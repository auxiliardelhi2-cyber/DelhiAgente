/**
 * DelhiAgente – Meta Ads e Pixel da Meta (API oficial de Marketing da Meta)
 * Criado em 03/12/2026 a pedido do Brayan, para ler os anúncios e o Pixel de graça, sem o Windsor.
 *
 * Grava nesta planilha:
 *   meta_ads_diario      – por dia e por anúncio: gasto, impressões, alcance, cliques no link, CTR, CPC,
 *                          visitas à página, carrinho, início da compra, compras, valor das compras e ROAS
 *   meta_ads_publico     – últimos 28 dias, por campanha, idade e gênero (para o próximo teste)
 *   meta_ads_regiao      – últimos 28 dias, por campanha e estado
 *   meta_pixel_diario    – por dia: quantos eventos o Pixel recebeu (visita, produto visto, busca, carrinho,
 *                          início da compra, compra)
 *   meta_pixel_paginas   – últimos 7 dias: páginas com mais "produto visto" e "adicionar ao carrinho"
 *                          (leitura experimental: se a Meta não aceitar, o erro aparece em meta_status)
 *   meta_status          – quando atualizou e se deu erro
 *
 * Só LÊ: não cria, não altera, não pausa e não apaga anúncio nenhum. Não gasta dinheiro.
 * Não mexe nas abas do GA4 nem nas do Instagram.
 *
 * ANTES DA PRIMEIRA VEZ:
 *   1. Em "Configurações do projeto" (engrenagem) > "Propriedades do script", crie:
 *        META_ADS_TOKEN  – o token do usuário do sistema (permissão ads_read). Nunca cole o token no código.
 *        META_ADS_CONTA  – o número da conta de anúncios (com ou sem "act_").
 *        META_PIXEL_ID   – opcional; se faltar, usa o Pixel 1734554410295902.
 *   2. Selecione a função "configurarMetaAds" e clique em Executar.
 *   Se a Meta responder que a versão da API não existe, troque MA_VERSAO abaixo pela versão atual.
 */

const MA_VERSAO = 'v26.0';
const MA_API = 'https://graph.facebook.com/' + MA_VERSAO + '/';
const MA_FUSO = 'America/Sao_Paulo';
const MA_PIXEL_PADRAO = '1734554410295902';
const MA_DIAS_INICIO = 90;   // primeira vez: histórico dos anúncios
const MA_DIAS_REVISAR = 7;   // a cada leitura: revisa a última semana (compras podem entrar até 7 dias depois do clique)
const MA_PIXEL_DIAS_INICIO = 28;
const MA_PIXEL_DIAS_REVISAR = 3;

const MA_COMPRA = ['omni_purchase', 'purchase', 'offsite_conversion.fb_pixel_purchase'];
const MA_CARRINHO = ['omni_add_to_cart', 'add_to_cart', 'offsite_conversion.fb_pixel_add_to_cart'];
const MA_CHECKOUT = ['omni_initiated_checkout', 'initiate_checkout', 'offsite_conversion.fb_pixel_initiate_checkout'];
const MA_VISITA = ['landing_page_view'];
const MA_EVENTOS_PIXEL = ['PageView', 'ViewContent', 'Search', 'AddToCart', 'InitiateCheckout', 'Purchase'];

/* ---------------- Rode uma vez ---------------- */

/** Primeira vez: confere o acesso, busca o histórico e liga a leitura automática. */
function configurarMetaAds() {
  maConta_(); maToken_();
  maStatus_('configurado_em', maAgora_());
  maTentar_('anuncios', function () { return maAtualizarAnuncios_(MA_DIAS_INICIO); });
  maTentar_('pixel', function () { return maAtualizarPixel_(MA_PIXEL_DIAS_INICIO); });
  maTentar_('publico', maAtualizarPublico_);
  maTentar_('regiao', maAtualizarRegiao_);
  maTentar_('paginas', maAtualizarPaginas_);
  instalarGatilhoMetaAds();
}

/* ---------------- O que roda sozinho ---------------- */

/** Todo dia às 7h30: anúncios, Pixel, público, região e páginas. */
function atualizarMetaAds() {
  maStatus_('atualizado_em', maAgora_());
  maTentar_('anuncios', function () { return maAtualizarAnuncios_(MA_DIAS_REVISAR); });
  maTentar_('pixel', function () { return maAtualizarPixel_(MA_PIXEL_DIAS_REVISAR); });
  maTentar_('publico', maAtualizarPublico_);
  maTentar_('regiao', maAtualizarRegiao_);
  maTentar_('paginas', maAtualizarPaginas_);
}

/* ---------------- Anúncios (por dia e por anúncio) ---------------- */

const MA_CAMPOS = ['date_start', 'campaign_name', 'adset_name', 'ad_name', 'ad_id', 'spend', 'impressions', 'reach',
  'frequency', 'inline_link_clicks', 'inline_link_click_ctr', 'cost_per_inline_link_click', 'actions', 'action_values'];

function maAtualizarAnuncios_(dias) {
  const linhas = maInsights_({
    level: 'ad', time_increment: 1, fields: MA_CAMPOS.join(','),
    time_range: JSON.stringify(maPeriodo_(dias))
  });
  const tabela = maLerAba_('meta_ads_diario', 'chave');
  linhas.forEach(function (r) {
    const compras = maAcao_(r.actions, MA_COMPRA);
    const valor = maAcao_(r.action_values, MA_COMPRA);
    const gasto = Number(r.spend || 0);
    tabela[r.date_start + '|' + r.ad_id] = {
      chave: r.date_start + '|' + r.ad_id, date: r.date_start,
      campanha: r.campaign_name || '', conjunto: r.adset_name || '', anuncio: r.ad_name || '', ad_id: r.ad_id || '',
      gasto: gasto, impressoes: maNum_(r.impressions), alcance: maNum_(r.reach), frequencia: maNum_(r.frequency),
      cliques_link: maNum_(r.inline_link_clicks), ctr_link: maNum_(r.inline_link_click_ctr),
      cpc_link: maNum_(r.cost_per_inline_link_click),
      visitas_pagina: maAcao_(r.actions, MA_VISITA), carrinho: maAcao_(r.actions, MA_CARRINHO),
      inicio_compra: maAcao_(r.actions, MA_CHECKOUT), compras: compras, valor_compras: valor,
      roas: gasto > 0 && valor !== '' ? Math.round(valor / gasto * 100) / 100 : '',
      lido_em: maAgora_()
    };
  });
  const cab = ['chave', 'date', 'campanha', 'conjunto', 'anuncio', 'ad_id', 'gasto', 'impressoes', 'alcance', 'frequencia',
    'cliques_link', 'ctr_link', 'cpc_link', 'visitas_pagina', 'carrinho', 'inicio_compra', 'compras', 'valor_compras',
    'roas', 'lido_em'];
  maGravar_('meta_ads_diario', cab, tabela, 'chave');
  return linhas.length;
}

/* ---------------- Público e região (últimos 28 dias) ---------------- */

function maAtualizarPublico_() {
  return maQuebra_('meta_ads_publico', 'age,gender', ['idade', 'genero'], function (r) { return [r.age || '', r.gender || '']; });
}

function maAtualizarRegiao_() {
  return maQuebra_('meta_ads_regiao', 'region', ['estado'], function (r) { return [r.region || '']; });
}

function maQuebra_(aba, breakdowns, colunas, valores) {
  const linhas = maInsights_({
    level: 'campaign', breakdowns: breakdowns, date_preset: 'last_28d',
    fields: 'campaign_name,spend,impressions,inline_link_clicks,actions,action_values'
  });
  const cab = ['campanha'].concat(colunas).concat(['gasto', 'impressoes', 'cliques_link', 'compras', 'valor_compras', 'lido_em']);
  const saida = [cab];
  linhas.forEach(function (r) {
    saida.push([r.campaign_name || ''].concat(valores(r)).concat([
      Number(r.spend || 0), maNum_(r.impressions), maNum_(r.inline_link_clicks),
      maAcao_(r.actions, MA_COMPRA), maAcao_(r.action_values, MA_COMPRA), maAgora_()]));
  });
  maEscrever_(aba, saida);
  return linhas.length;
}

/* ---------------- Pixel (eventos por dia) ---------------- */

function maAtualizarPixel_(dias) {
  const pixel = maPixel_();
  const tabela = maLerAba_('meta_pixel_diario', 'date');
  const hoje0 = maMeiaNoite_(new Date());
  for (let i = dias; i >= 0; i--) {
    const ini = new Date(hoje0.getTime() - i * 864e5);
    const fim = new Date(ini.getTime() + 864e5);
    const data = Utilities.formatDate(ini, MA_FUSO, 'yyyy-MM-dd');
    const res = maGet_(pixel + '/stats', {
      aggregation: 'event', start_time: Math.floor(ini / 1000), end_time: Math.floor(fim / 1000)
    });
    const linha = { date: data, outros: 0 };
    MA_EVENTOS_PIXEL.forEach(function (e) { linha[e] = 0; });
    (res.data || []).forEach(function (bloco) {
      (bloco.data || []).forEach(function (d) {
        if (MA_EVENTOS_PIXEL.indexOf(d.value) >= 0) linha[d.value] += Number(d.count || 0);
        else linha.outros += Number(d.count || 0);
      });
    });
    linha.parcial = i === 0 ? 'sim (dia em andamento)' : '';
    linha.lido_em = maAgora_();
    tabela[data] = linha;
  }
  const cab = ['date'].concat(MA_EVENTOS_PIXEL).concat(['outros', 'parcial', 'lido_em']);
  maGravar_('meta_pixel_diario', cab, tabela, 'date');
  return dias + 1;
}

/** Experimental: páginas com mais produto visto e carrinho nos últimos 7 dias. */
function maAtualizarPaginas_() {
  const pixel = maPixel_();
  const fim = new Date(); const ini = new Date(fim.getTime() - 7 * 864e5);
  const contagem = {};
  ['ViewContent', 'AddToCart'].forEach(function (evento) {
    const res = maGet_(pixel + '/stats', {
      aggregation: 'url', event: evento, start_time: Math.floor(ini / 1000), end_time: Math.floor(fim / 1000)
    });
    (res.data || []).forEach(function (bloco) {
      (bloco.data || []).forEach(function (d) {
        const url = String(d.value || '').split('?')[0];
        if (!url) return;
        contagem[url] = contagem[url] || { ViewContent: 0, AddToCart: 0 };
        contagem[url][evento] += Number(d.count || 0);
      });
    });
  });
  const lista = Object.keys(contagem).map(function (u) { return [u, contagem[u].ViewContent, contagem[u].AddToCart]; })
    .sort(function (a, b) { return b[1] - a[1]; }).slice(0, 100);
  const saida = [['url', 'produto_visto_7d', 'carrinho_7d', 'lido_em']]
    .concat(lista.map(function (l) { return l.concat([maAgora_()]); }));
  maEscrever_('meta_pixel_paginas', saida);
  return lista.length;
}

/* ---------------- Chamadas à API ---------------- */

function maToken_() {
  const t = PropertiesService.getScriptProperties().getProperty('META_ADS_TOKEN');
  if (!t) throw new Error('Falta o token: crie a propriedade do script META_ADS_TOKEN (Configurações do projeto > Propriedades do script).');
  return t;
}

function maConta_() {
  const c = String(PropertiesService.getScriptProperties().getProperty('META_ADS_CONTA') || '').trim();
  if (!c) throw new Error('Falta a conta: crie a propriedade do script META_ADS_CONTA com o número da conta de anúncios.');
  return c.indexOf('act_') === 0 ? c : 'act_' + c.replace(/\D/g, '');
}

function maPixel_() {
  return String(PropertiesService.getScriptProperties().getProperty('META_PIXEL_ID') || MA_PIXEL_PADRAO).trim();
}

function maGet_(caminho, params) {
  const q = Object.keys(params || {}).map(function (k) { return k + '=' + encodeURIComponent(params[k]); });
  q.push('access_token=' + encodeURIComponent(maToken_()));
  return maFetch_(MA_API + caminho + '?' + q.join('&'));
}

function maFetch_(url) {
  const r = UrlFetchApp.fetch(url, { muteHttpExceptions: true });
  const j = JSON.parse(r.getContentText() || '{}');
  if (j.error || r.getResponseCode() >= 300) {
    // a mensagem nunca leva o token
    throw new Error('Meta ' + r.getResponseCode() + ': ' + String((j.error && j.error.message) || r.getContentText()).slice(0, 200));
  }
  return j;
}

/** Insights da conta, juntando todas as páginas da resposta. */
function maInsights_(params) {
  params.limit = params.limit || 500;
  let res = maGet_(maConta_() + '/insights', params);
  let todas = (res.data || []).slice();
  let voltas = 0;
  while (res.paging && res.paging.next && voltas < 50) {
    res = maFetch_(res.paging.next);
    todas = todas.concat(res.data || []);
    voltas++;
  }
  return todas;
}

/** Soma o primeiro tipo de ação encontrado (a Meta repete a compra com nomes diferentes). */
function maAcao_(lista, tipos) {
  if (!lista || !lista.length) return '';
  for (let i = 0; i < tipos.length; i++) {
    const a = lista.filter(function (x) { return x.action_type === tipos[i]; })[0];
    if (a) return Number(a.value || 0);
  }
  return '';
}

/* ---------------- Planilha ---------------- */

function maEscrever_(nome, linhas) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const aba = ss.getSheetByName(nome) || ss.insertSheet(nome);
  aba.clearContents();
  if (linhas.length) {
    const TEXTO = ['chave', 'date', 'ad_id', 'lido_em', 'url'];
    linhas[0].forEach(function (c, i) {
      if (TEXTO.indexOf(c) >= 0) aba.getRange(1, i + 1, linhas.length, 1).setNumberFormat('@');
    });
    aba.getRange(1, 1, linhas.length, linhas[0].length).setValues(linhas);
  }
  aba.setFrozenRows(1);
}

function maLerAba_(nome, chave) {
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
  return linhas;
}

function maGravar_(nome, cab, linhas, ordenarPor) {
  const lista = Object.keys(linhas).map(function (k) { return linhas[k]; })
    .sort(function (a, b) { return String(a[ordenarPor]) < String(b[ordenarPor]) ? -1 : 1; });
  maEscrever_(nome, [cab].concat(lista.map(function (o) { return cab.map(function (c) { return maVal_(o[c]); }); })));
}

function maStatus_(item, valor) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const aba = ss.getSheetByName('meta_status') || ss.insertSheet('meta_status');
  if (aba.getLastRow() === 0) aba.appendRow(['item', 'valor']);
  const itens = aba.getRange(1, 1, aba.getLastRow(), 1).getValues().map(function (l) { return l[0]; });
  const i = itens.indexOf(item);
  if (i >= 0) aba.getRange(i + 1, 2).setValue(valor); else aba.appendRow([item, valor]);
}

function maTentar_(nome, fn) {
  try { maStatus_(nome + '_linhas', fn()); maStatus_(nome + '_erro', ''); }
  catch (e) { maStatus_(nome + '_erro', String(e.message || e).slice(0, 300)); }
}

/* ---------------- Datas e valores ---------------- */

function maAgora_() { return Utilities.formatDate(new Date(), MA_FUSO, 'yyyy-MM-dd HH:mm'); }
function maMeiaNoite_(d) { return new Date(Utilities.formatDate(d, MA_FUSO, "yyyy-MM-dd'T'00:00:00XXX")); }
function maPeriodo_(dias) {
  const hoje = new Date();
  return {
    since: Utilities.formatDate(new Date(hoje.getTime() - dias * 864e5), MA_FUSO, 'yyyy-MM-dd'),
    until: Utilities.formatDate(hoje, MA_FUSO, 'yyyy-MM-dd')
  };
}
function maNum_(x) { return (x === undefined || x === null || x === '') ? '' : Number(x); }
function maVal_(x) { return (x === undefined || x === null) ? '' : x; }

/* ---------------- Gatilho ---------------- */

function instalarGatilhoMetaAds() {
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (t.getHandlerFunction() === 'atualizarMetaAds') ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger('atualizarMetaAds').timeBased().everyDays(1).atHour(7).nearMinute(30).inTimezone(MA_FUSO).create();
}
