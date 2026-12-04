/**
 * DelhiAgente – Google Ads → planilha "DelhiAgente"
 * Roda dentro do Google Ads (Ferramentas → Ações em massa → Scripts).
 * Só LÊ os dados da conta: não cria, não altera e não pausa nada.
 * Grava 4 abas na planilha: ads_diario, ads_termos, ads_produtos e ads_status.
 */

const PLANILHA_URL = 'https://docs.google.com/spreadsheets/d/1cEvigl_QHse1T4DBiPfW70oDHmxpPsI-pPPuLawWTEU/edit';
const DIAS = 90;          // histórico da aba ads_diario
const DIAS_DETALHE = 30;  // termos de busca e produtos

function main() {
  const ss = SpreadsheetApp.openByUrl(PLANILHA_URL);
  const status = [['item', 'valor'], ['atualizado_em', agora()], ['conta', AdsApp.currentAccount().getName() + ' (' + AdsApp.currentAccount().getCustomerId() + ')']];
  const passos = [
    ['ads_diario', diario],
    ['ads_termos', termos],
    ['ads_produtos', produtos]
  ];
  passos.forEach(function (p) {
    try {
      const linhas = p[1]();
      escrever(ss, p[0], linhas);
      status.push([p[0] + '_linhas', linhas.length - 1]);
      status.push([p[0] + '_erro', '']);
    } catch (e) {
      status.push([p[0] + '_linhas', 0]);
      status.push([p[0] + '_erro', String(e.message || e)]);
    }
  });
  escrever(ss, 'ads_status', status);
}

/* Campanha por dia: custo, cliques, conversões e valor das conversões */
function diario() {
  const q = 'SELECT segments.date, campaign.name, campaign.advertising_channel_type, ' +
    'metrics.impressions, metrics.clicks, metrics.cost_micros, metrics.conversions, metrics.conversions_value ' +
    'FROM campaign WHERE segments.date BETWEEN "' + dataStr(DIAS) + '" AND "' + dataStr(1) + '" AND metrics.impressions > 0';
  const linhas = [['date', 'campaign', 'channel_type', 'impressions', 'clicks', 'cost', 'conversions', 'conversions_value']];
  const it = AdsApp.search(q);
  while (it.hasNext()) {
    const r = it.next();
    linhas.push([r.segments.date, r.campaign.name, r.campaign.advertisingChannelType,
      num(r.metrics.impressions), num(r.metrics.clicks), num(r.metrics.costMicros) / 1e6,
      num(r.metrics.conversions), num(r.metrics.conversionsValue)]);
  }
  linhas.splice(1, linhas.length - 1, ...linhas.slice(1).sort(function (a, b) { return a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0; }));
  return linhas;
}

/* O que as pessoas digitaram no Google antes de clicar no anúncio (últimos 30 dias) */
function termos() {
  const q = 'SELECT search_term_view.search_term, campaign.name, ' +
    'metrics.impressions, metrics.clicks, metrics.cost_micros, metrics.conversions, metrics.conversions_value ' +
    'FROM search_term_view WHERE segments.date BETWEEN "' + dataStr(DIAS_DETALHE) + '" AND "' + dataStr(1) + '" ' +
    'ORDER BY metrics.clicks DESC LIMIT 500';
  const linhas = [['search_term', 'campaign', 'impressions', 'clicks', 'cost', 'conversions', 'conversions_value']];
  const it = AdsApp.search(q);
  while (it.hasNext()) {
    const r = it.next();
    linhas.push([r.searchTermView.searchTerm, r.campaign.name, num(r.metrics.impressions), num(r.metrics.clicks),
      num(r.metrics.costMicros) / 1e6, num(r.metrics.conversions), num(r.metrics.conversionsValue)]);
  }
  return linhas;
}

/* Produtos nos anúncios de Shopping / Performance Max (últimos 30 dias) */
function produtos() {
  const q = 'SELECT segments.product_item_id, segments.product_title, ' +
    'metrics.impressions, metrics.clicks, metrics.cost_micros, metrics.conversions, metrics.conversions_value ' +
    'FROM shopping_performance_view WHERE segments.date BETWEEN "' + dataStr(DIAS_DETALHE) + '" AND "' + dataStr(1) + '" ' +
    'ORDER BY metrics.clicks DESC LIMIT 500';
  const linhas = [['product_id', 'product_title', 'impressions', 'clicks', 'cost', 'conversions', 'conversions_value']];
  const it = AdsApp.search(q);
  while (it.hasNext()) {
    const r = it.next();
    linhas.push([r.segments.productItemId, r.segments.productTitle, num(r.metrics.impressions), num(r.metrics.clicks),
      num(r.metrics.costMicros) / 1e6, num(r.metrics.conversions), num(r.metrics.conversionsValue)]);
  }
  return linhas;
}

/* ---------- ajudantes ---------- */

function num(v) { return Number(v || 0); }

function dataStr(diasAtras) {
  const tz = AdsApp.currentAccount().getTimeZone();
  return Utilities.formatDate(new Date(Date.now() - diasAtras * 864e5), tz, 'yyyy-MM-dd');
}

function agora() {
  return Utilities.formatDate(new Date(), 'America/Sao_Paulo', 'yyyy-MM-dd HH:mm');
}

function escrever(ss, nome, linhas) {
  const aba = ss.getSheetByName(nome) || ss.insertSheet(nome);
  aba.clearContents();
  if (linhas.length) aba.getRange(1, 1, linhas.length, linhas[0].length).setValues(linhas);
  aba.setFrozenRows(1);
}
