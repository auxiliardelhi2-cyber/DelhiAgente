/**
 * DelhiAgente – Instagram (API oficial do Instagram, com login do Instagram)
 * Criado em 30/11/2026 a pedido do Brayan, para substituir o Windsor no Instagram de graça.
 *
 * Grava nesta planilha:
 *   ig_posts         – os 40 posts mais recentes do feed e Reels, com alcance, visualizações, salvamentos e compartilhamentos
 *   ig_stories       – cada story, lido várias vezes por dia enquanto está no ar (a API só guarda stories por 24 horas)
 *   ig_conta_diario  – alcance, visualizações, interações, visitas ao perfil e cliques no site, por dia, e seguidores
 *   ig_status        – quando atualizou e se deu erro
 *
 * Só LÊ o Instagram: não publica, não comenta, não altera nada.
 * Não mexe nas abas do GA4 (ga4_diario, ga4_campanhas, status).
 *
 * ANTES DA PRIMEIRA VEZ:
 *   1. Em "Configurações do projeto" (engrenagem) > "Propriedades do script", crie a propriedade
 *      IG_TOKEN com o token gerado no painel da Meta. Nunca cole o token no código.
 *   2. Selecione a função "configurarInstagram" e clique em Executar.
 */

const IG_API = 'https://graph.instagram.com/v26.0/';
const IG_POSTS_LIMITE = 40;
const IG_DIAS_INICIO = 28;   // dias buscados na primeira vez (aba ig_conta_diario)
const IG_DIAS_REVISAR = 3;   // a cada leitura, revisa os últimos dias (os dados podem atrasar até 48 h)
const FUSO = 'America/Sao_Paulo';

const METRICAS_FEED = ['views', 'reach', 'saved', 'shares', 'total_interactions'];
const METRICAS_REELS = ['views', 'reach', 'saved', 'shares', 'total_interactions', 'ig_reels_avg_watch_time'];
const METRICAS_STORY = ['views', 'reach', 'replies', 'shares', 'total_interactions', 'profile_visits', 'follows', 'navigation'];
const METRICAS_CONTA = ['reach', 'views', 'accounts_engaged', 'total_interactions', 'profile_views', 'website_clicks'];

/* ---------------- Rode uma vez ---------------- */

/** Primeira vez: confere o token, busca tudo e liga as leituras automáticas. */
function configurarInstagram() {
  igToken_();
  atualizarContaIG_(IG_DIAS_INICIO);
  atualizarInstagram();
  instalarGatilhosInstagram();
}

/* ---------------- O que roda sozinho ---------------- */

/** Todo dia às 7h: conta, posts e stories. */
function atualizarInstagram() {
  status_('atualizado_em', agora_());
  tentar_('conta', function () { return atualizarContaIG_(IG_DIAS_REVISAR); });
  tentar_('posts', atualizarPostsIG_);
  tentar_('stories', atualizarStoriesIG_);
}

/** A cada 3 horas: só os stories, para pegar os números antes de sumirem (24 h). */
function atualizarStoriesIG() {
  tentar_('stories', atualizarStoriesIG_);
}

/** Toda segunda às 5h: renova o token por mais 60 dias. */
function renovarTokenIG() {
  const r = UrlFetchApp.fetch('https://graph.instagram.com/refresh_access_token?grant_type=ig_refresh_token&access_token='
    + encodeURIComponent(igToken_()), { muteHttpExceptions: true });
  const j = JSON.parse(r.getContentText() || '{}');
  if (!j.access_token) {
    status_('token_erro', JSON.stringify(j.error || j).slice(0, 300));
    throw new Error('Não consegui renovar o token: ' + JSON.stringify(j.error || j).slice(0, 300));
  }
  PropertiesService.getScriptProperties().setProperty('IG_TOKEN', j.access_token);
  const vence = new Date(Date.now() + (j.expires_in || 0) * 1000);
  status_('token_renovado_em', agora_());
  status_('token_vence_em', Utilities.formatDate(vence, FUSO, 'yyyy-MM-dd'));
  status_('token_erro', '');
}

/* ---------------- Conta (por dia) ---------------- */

function atualizarContaIG_(dias) {
  const me = igGet_('me', { fields: 'user_id,username,followers_count,media_count' });
  const tabela = lerAba_('ig_conta_diario', 'date');
  const hoje0 = meiaNoite_(new Date());
  for (let i = dias; i >= 1; i--) {
    const ini = new Date(hoje0.getTime() - i * 864e5);
    const fim = new Date(hoje0.getTime() - (i - 1) * 864e5);
    const data = Utilities.formatDate(ini, FUSO, 'yyyy-MM-dd');
    const v = insightsConta_(ini, fim);
    const linha = tabela.linhas[data] || {};
    linha.date = data;
    METRICAS_CONTA.forEach(function (m) { if (v[m] !== undefined) linha[m] = v[m]; });
    tabela.linhas[data] = linha;
  }
  // Seguidores: foto do dia de hoje (a API dá só o total atual)
  const dHoje = Utilities.formatDate(hoje0, FUSO, 'yyyy-MM-dd');
  const lh = tabela.linhas[dHoje] || { date: dHoje };
  lh.seguidores = me.followers_count;
  tabela.linhas[dHoje] = lh;

  const cab = ['date'].concat(METRICAS_CONTA).concat(['seguidores']);
  gravarTabela_('ig_conta_diario', cab, tabela.linhas, 'date');
  status_('conta_usuario', me.username || '');
  return Object.keys(tabela.linhas).length;
}

function insightsConta_(ini, fim) {
  const base = { period: 'day', metric_type: 'total_value', since: Math.floor(ini / 1000), until: Math.floor(fim / 1000) };
  try {
    return valoresConta_(igGet_('me/insights', Object.assign({ metric: METRICAS_CONTA.join(',') }, base)));
  } catch (e) {
    // Se uma métrica falhar, busca uma por uma e deixa em branco a que não vier
    const out = {};
    METRICAS_CONTA.forEach(function (m) {
      try { Object.assign(out, valoresConta_(igGet_('me/insights', Object.assign({ metric: m }, base)))); } catch (e2) { }
    });
    return out;
  }
}

function valoresConta_(res) {
  const out = {};
  (res.data || []).forEach(function (d) {
    if (d.total_value && d.total_value.value !== undefined) out[d.name] = d.total_value.value;
    else if (d.values && d.values.length) out[d.name] = d.values[d.values.length - 1].value;
  });
  return out;
}

/* ---------------- Posts do feed e Reels ---------------- */

function atualizarPostsIG_() {
  const res = igGet_('me/media', {
    fields: 'id,caption,media_type,media_product_type,permalink,timestamp,like_count,comments_count',
    limit: IG_POSTS_LIMITE
  });
  const cab = ['id', 'timestamp', 'media_type', 'media_product_type', 'permalink', 'legenda_inicio',
    'views', 'reach', 'saved', 'shares', 'likes', 'comments', 'total_interactions', 'ig_reels_avg_watch_time', 'erro', 'lido_em'];
  const linhas = [cab];
  (res.data || []).forEach(function (m) {
    const metr = m.media_product_type === 'REELS' ? METRICAS_REELS : METRICAS_FEED;
    const r = insightsMidia_(m.id, metr);
    const v = r.valores;
    linhas.push([
      m.id, dataLocal_(m.timestamp), m.media_type || '', m.media_product_type || '', m.permalink || '',
      (m.caption || '').replace(/\s+/g, ' ').slice(0, 80),
      val_(v.views), val_(v.reach), val_(v.saved), val_(v.shares),
      val_(m.like_count), val_(m.comments_count), val_(v.total_interactions), val_(v.ig_reels_avg_watch_time),
      r.erro, agora_()
    ]);
  });
  escreverIG_('ig_posts', linhas);
  return linhas.length - 1;
}

/* ---------------- Stories (ficam 24 h na API) ---------------- */

function atualizarStoriesIG_() {
  const res = igGet_('me/stories', { fields: 'id,media_type,permalink,timestamp' });
  const tabela = lerAba_('ig_stories', 'id');
  (res.data || []).forEach(function (s) {
    const r = insightsMidia_(s.id, METRICAS_STORY);
    const linha = tabela.linhas[s.id] || {};
    linha.id = s.id;
    linha.timestamp = dataLocal_(s.timestamp);
    linha.media_type = s.media_type || '';
    linha.permalink = s.permalink || '';
    METRICAS_STORY.forEach(function (m) { if (r.valores[m] !== undefined) linha[m] = r.valores[m]; });
    linha.erro = r.erro;
    linha.ultima_leitura = agora_();
    tabela.linhas[s.id] = linha;
  });
  const cab = ['id', 'timestamp', 'media_type', 'permalink'].concat(METRICAS_STORY).concat(['erro', 'ultima_leitura']);
  gravarTabela_('ig_stories', cab, tabela.linhas, 'timestamp');
  status_('stories_no_ar', (res.data || []).length);
  status_('stories_lido_em', agora_());
  return Object.keys(tabela.linhas).length;
}

/* ---------------- Insights de um post ou story ---------------- */

function insightsMidia_(id, metricas) {
  try {
    return { valores: valoresMidia_(igGet_(id + '/insights', { metric: metricas.join(',') })), erro: '' };
  } catch (e) {
    // Uma por uma: métricas de story abaixo de 5 voltam com erro (código 10) e ficam em branco
    const out = {}; const erros = [];
    metricas.forEach(function (m) {
      try { Object.assign(out, valoresMidia_(igGet_(id + '/insights', { metric: m }))); }
      catch (e2) { if (e2.code !== 10) erros.push(m + ': ' + String(e2.message || e2).slice(0, 80)); }
    });
    return { valores: out, erro: erros.join(' | ').slice(0, 300) };
  }
}

function valoresMidia_(res) {
  const out = {};
  (res.data || []).forEach(function (d) {
    if (d.values && d.values.length) out[d.name] = d.values[0].value;
    else if (d.total_value) out[d.name] = d.total_value.value;
  });
  return out;
}

/* ---------------- Chamadas à API ---------------- */

function igToken_() {
  const t = PropertiesService.getScriptProperties().getProperty('IG_TOKEN');
  if (!t) throw new Error('Falta o token: crie a propriedade do script IG_TOKEN (Configurações do projeto > Propriedades do script).');
  return t;
}

function igGet_(caminho, params) {
  const q = Object.keys(params || {}).map(function (k) { return k + '=' + encodeURIComponent(params[k]); });
  q.push('access_token=' + encodeURIComponent(igToken_()));
  const r = UrlFetchApp.fetch(IG_API + caminho + '?' + q.join('&'), { muteHttpExceptions: true });
  const j = JSON.parse(r.getContentText() || '{}');
  if (j.error || r.getResponseCode() >= 300) {
    const e = new Error('Instagram ' + r.getResponseCode() + ': ' + ((j.error && j.error.message) || r.getContentText()).slice(0, 200));
    e.code = j.error && j.error.code;
    throw e;
  }
  return j;
}

/* ---------------- Planilha ---------------- */

function escreverIG_(nome, linhas) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const aba = ss.getSheetByName(nome) || ss.insertSheet(nome);
  aba.clearContents();
  if (linhas.length) {
    // ids e datas como texto: ids longos perderiam dígitos como número, e datas mudariam de formato
    const TEXTO = ['id', 'date', 'timestamp', 'lido_em', 'ultima_leitura'];
    linhas[0].forEach(function (c, i) {
      if (TEXTO.indexOf(c) >= 0) aba.getRange(1, i + 1, linhas.length, 1).setNumberFormat('@');
    });
    aba.getRange(1, 1, linhas.length, linhas[0].length).setValues(linhas);
  }
  aba.setFrozenRows(1);
}

/** Lê uma aba como { chave: {coluna: valor} } para atualizar sem apagar o histórico. */
function lerAba_(nome, chave) {
  const aba = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(nome);
  const linhas = {};
  if (aba && aba.getLastRow() > 1) {
    const dados = aba.getDataRange().getDisplayValues();
    const cab = dados[0];
    dados.slice(1).forEach(function (l) {
      const o = {}; cab.forEach(function (c, i) { o[c] = l[i]; });
      if (o[chave]) linhas[o[chave]] = o;
    });
  }
  return { linhas: linhas };
}

function gravarTabela_(nome, cab, linhas, ordenarPor) {
  const lista = Object.keys(linhas).map(function (k) { return linhas[k]; })
    .sort(function (a, b) { return String(a[ordenarPor]) < String(b[ordenarPor]) ? -1 : 1; });
  escreverIG_(nome, [cab].concat(lista.map(function (o) { return cab.map(function (c) { return val_(o[c]); }); })));
}

function status_(item, valor) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const aba = ss.getSheetByName('ig_status') || ss.insertSheet('ig_status');
  if (aba.getLastRow() === 0) aba.appendRow(['item', 'valor']);
  const itens = aba.getRange(1, 1, aba.getLastRow(), 1).getValues().map(function (l) { return l[0]; });
  const i = itens.indexOf(item);
  if (i >= 0) aba.getRange(i + 1, 2).setValue(valor); else aba.appendRow([item, valor]);
}

function tentar_(nome, fn) {
  try { status_(nome + '_linhas', fn()); status_(nome + '_erro', ''); }
  catch (e) { status_(nome + '_erro', String(e.message || e).slice(0, 300)); }
}

/* ---------------- Datas e valores ---------------- */

function agora_() { return Utilities.formatDate(new Date(), FUSO, 'yyyy-MM-dd HH:mm'); }
function dataLocal_(iso) { return iso ? Utilities.formatDate(new Date(iso.replace(/\+0000$/, 'Z')), FUSO, 'yyyy-MM-dd HH:mm') : ''; }
function meiaNoite_(d) { return new Date(Utilities.formatDate(d, FUSO, "yyyy-MM-dd'T'00:00:00XXX")); }
function val_(x) { return (x === undefined || x === null) ? '' : x; }

/* ---------------- Gatilhos ---------------- */

function instalarGatilhosInstagram() {
  const nossos = ['atualizarInstagram', 'atualizarStoriesIG', 'renovarTokenIG'];
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (nossos.indexOf(t.getHandlerFunction()) >= 0) ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger('atualizarInstagram').timeBased().everyDays(1).atHour(7).inTimezone(FUSO).create();
  ScriptApp.newTrigger('atualizarStoriesIG').timeBased().everyHours(3).create();
  ScriptApp.newTrigger('renovarTokenIG').timeBased().onWeekDay(ScriptApp.WeekDay.MONDAY).atHour(5).inTimezone(FUSO).create();
}
