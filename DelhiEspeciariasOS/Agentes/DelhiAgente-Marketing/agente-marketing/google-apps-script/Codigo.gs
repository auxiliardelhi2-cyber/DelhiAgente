/**
 * DelhiAgente – Dados Google (GA4 e Search Console)
 * Puxa os dados todo dia, por volta das 6h, e grava nas abas desta planilha.
 * Só LÊ o GA4 e o Search Console: não altera nada neles.
 *
 * Primeira vez: selecione a função "configurarTudo" e clique em Executar.
 */

const GA4_PROPRIEDADE = '396146048';      // "Loja Delhi Especiarias - GA4" (a única usada pelo agente)
const SITE_PISTA = 'delhiespeciarias';     // usado para achar o site no Search Console
const DIAS_GA4 = 90;
const DIAS_SC = 90;

/** Rode esta uma vez: busca os dados agora e liga a atualização diária. */
function configurarTudo() {
  atualizarTudo();
  instalarGatilho();
}

/** Atualização completa (é o que roda todo dia). */
function atualizarTudo() {
  const status = [['item', 'valor']];
  status.push(['atualizado_em', Utilities.formatDate(new Date(), 'America/Sao_Paulo', 'yyyy-MM-dd HH:mm')]);
  try {
    status.push(['ga4_linhas', atualizarGA4()]);
    status.push(['ga4_erro', '']);
  } catch (e) {
    status.push(['ga4_linhas', 0]);
    status.push(['ga4_erro', String(e.message || e)]);
  }
  try {
    status.push(['ga4_campanhas_linhas', atualizarCampanhas()]);
    status.push(['ga4_campanhas_erro', '']);
  } catch (e) {
    status.push(['ga4_campanhas_linhas', 0]);
    status.push(['ga4_campanhas_erro', String(e.message || e)]);
  }
  try {
    const r = atualizarSearchConsole();
    status.push(['sc_site', r.site]);
    status.push(['sc_linhas_diario', r.diario]);
    status.push(['sc_linhas_consultas', r.consultas]);
    status.push(['sc_linhas_paginas', r.paginas]);
    status.push(['sc_erro', '']);
  } catch (e) {
    status.push(['sc_site', '']);
    status.push(['sc_erro', String(e.message || e)]);
  }
  escrever('status', status);
}

/* ---------------- GA4 ---------------- */

function atualizarGA4() {
  const req = {
    dateRanges: [{ startDate: DIAS_GA4 + 'daysAgo', endDate: 'yesterday' }],
    dimensions: [{ name: 'date' }, { name: 'sessionDefaultChannelGroup' }, { name: 'sessionSourceMedium' }],
    metrics: [{ name: 'sessions' }, { name: 'ecommercePurchases' }, { name: 'purchaseRevenue' }],
    limit: 100000
  };
  const res = AnalyticsData.Properties.runReport(req, 'properties/' + GA4_PROPRIEDADE);
  const linhas = [['date', 'session_default_channel_group', 'session_source_medium', 'sessions', 'ecommerce_purchases', 'purchase_revenue']];
  (res.rows || []).forEach(function (r) {
    const d = r.dimensionValues[0].value; // AAAAMMDD
    linhas.push([
      d.slice(0, 4) + '-' + d.slice(4, 6) + '-' + d.slice(6, 8),
      r.dimensionValues[1].value,
      r.dimensionValues[2].value,
      Number(r.metricValues[0].value),
      Number(r.metricValues[1].value),
      Number(r.metricValues[2].value)
    ]);
  });
  linhas.splice(1, linhas.length - 1, ...linhas.slice(1).sort(function (a, b) { return a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0; }));
  escrever('ga4_diario', linhas);
  return linhas.length - 1;
}

/* ---------------- Search Console ---------------- */

function scGet(url) {
  const r = UrlFetchApp.fetch(url, {
    headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() },
    muteHttpExceptions: true
  });
  if (r.getResponseCode() >= 300) throw new Error('Search Console ' + r.getResponseCode() + ': ' + r.getContentText().slice(0, 300));
  return JSON.parse(r.getContentText());
}

function scQuery(site, body) {
  const url = 'https://www.googleapis.com/webmasters/v3/sites/' + encodeURIComponent(site) + '/searchAnalytics/query';
  const r = UrlFetchApp.fetch(url, {
    method: 'post',
    contentType: 'application/json',
    payload: JSON.stringify(body),
    headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() },
    muteHttpExceptions: true
  });
  if (r.getResponseCode() >= 300) throw new Error('Search Console ' + r.getResponseCode() + ': ' + r.getContentText().slice(0, 300));
  return JSON.parse(r.getContentText()).rows || [];
}

function acharSite() {
  const sites = (scGet('https://www.googleapis.com/webmasters/v3/sites').siteEntry || [])
    .filter(function (s) { return s.siteUrl.indexOf(SITE_PISTA) >= 0 && s.permissionLevel !== 'siteUnverifiedUser'; })
    .map(function (s) { return s.siteUrl; });
  if (!sites.length) throw new Error('Nenhum site com "' + SITE_PISTA + '" no Search Console desta conta. Dê acesso a esta conta Google no Search Console.');
  const dominio = sites.filter(function (s) { return s.indexOf('sc-domain:') === 0; });
  return dominio.length ? dominio[0] : sites[0];
}

function dataStr(diasAtras) {
  const d = new Date(Date.now() - diasAtras * 864e5);
  return Utilities.formatDate(d, 'America/Sao_Paulo', 'yyyy-MM-dd');
}

function atualizarSearchConsole() {
  const site = acharSite();
  const ini = dataStr(DIAS_SC), fim = dataStr(1);

  const diario = [['date', 'clicks', 'impressions', 'ctr', 'position']];
  scQuery(site, { startDate: ini, endDate: fim, dimensions: ['date'], rowLimit: 25000 }).forEach(function (r) {
    diario.push([r.keys[0], r.clicks, r.impressions, r.ctr, r.position]);
  });
  escrever('sc_diario', diario);

  // Buscas por dia nos últimos 35 dias (para comparar semanas)
  const consultas = [['date', 'query', 'clicks', 'impressions', 'ctr', 'position']];
  scQuery(site, { startDate: dataStr(35), endDate: fim, dimensions: ['date', 'query'], rowLimit: 25000 }).forEach(function (r) {
    consultas.push([r.keys[0], r.keys[1], r.clicks, r.impressions, r.ctr, r.position]);
  });
  escrever('sc_consultas', consultas);

  // Páginas mais vistas na busca nos últimos 28 dias
  const paginas = [['page', 'clicks', 'impressions', 'ctr', 'position']];
  scQuery(site, { startDate: dataStr(28), endDate: fim, dimensions: ['page'], rowLimit: 500 }).forEach(function (r) {
    paginas.push([r.keys[0], r.clicks, r.impressions, r.ctr, r.position]);
  });
  escrever('sc_paginas', paginas);

  return { site: site, diario: diario.length - 1, consultas: consultas.length - 1, paginas: paginas.length - 1 };
}

/* ---------------- Planilha e gatilho ---------------- */

function escrever(nome, linhas) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const aba = ss.getSheetByName(nome) || ss.insertSheet(nome);
  aba.clearContents();
  if (linhas.length) aba.getRange(1, 1, linhas.length, linhas[0].length).setValues(linhas);
  aba.setFrozenRows(1);
}

function instalarGatilho() {
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (t.getHandlerFunction() === 'atualizarTudo') ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger('atualizarTudo').timeBased().everyDays(1).atHour(6).inTimezone('America/Sao_Paulo').create();
}

/* ---------------- GA4: campanhas (UTM) ---------------- */
/* Aba ga4_campanhas: visitas, compras e vendas por campanha (utm_campaign), últimos 35 dias.
   Acrescentado em 23/11/2026 a pedido do Brayan, para medir a Black Friday. Não mexe na aba ga4_diario. */
function atualizarCampanhas() {
  const req = {
    dateRanges: [{ startDate: '35daysAgo', endDate: 'yesterday' }],
    dimensions: [{ name: 'date' }, { name: 'sessionCampaignName' }, { name: 'sessionSourceMedium' }],
    metrics: [{ name: 'sessions' }, { name: 'ecommercePurchases' }, { name: 'purchaseRevenue' }],
    limit: 100000
  };
  const res = AnalyticsData.Properties.runReport(req, 'properties/' + GA4_PROPRIEDADE);
  const linhas = [['date', 'campaign', 'session_source_medium', 'sessions', 'ecommerce_purchases', 'purchase_revenue']];
  (res.rows || []).forEach(function (r) {
    const c = r.dimensionValues[1].value;
    if (c === '(not set)' || c === '(organic)' || c === '(direct)' || c === '(referral)') return;
    const d = r.dimensionValues[0].value; // AAAAMMDD
    linhas.push([
      d.slice(0, 4) + '-' + d.slice(4, 6) + '-' + d.slice(6, 8),
      c,
      r.dimensionValues[2].value,
      Number(r.metricValues[0].value),
      Number(r.metricValues[1].value),
      Number(r.metricValues[2].value)
    ]);
  });
  linhas.splice(1, linhas.length - 1, ...linhas.slice(1).sort(function (a, b) { return a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0; }));
  escrever('ga4_campanhas', linhas);
  return linhas.length - 1;
}
