
// core.js - regras puras e testaveis do produto. Sem DOM, sem rede,
// sem relogio escondido: a data de referência entra por parametro.
import { REGRAS } from './dados.js';

export function sinal(nivel, titulo, detalhe, regra) {
  const r = REGRAS[regra] || { fonte: 'Fonte não declarada', dataFonte: '2026-12-31' };
  return { nivel, titulo, detalhe, fonte: r.fonte, dataFonte: r.dataFonte };
}
export function parseData(v) {
  if (typeof v !== 'string') return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v.trim());
  if (!m) return null;
  const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  if (d.getUTCFullYear() !== +m[1] || d.getUTCMonth() !== +m[2] - 1 || d.getUTCDate() !== +m[3]) return null;
  return d;
}
export function isoData(d) { return d.toISOString().slice(0, 10); }
export function somarDias(iso, dias) {
  const d = parseData(iso); if (!d) return '';
  d.setUTCDate(d.getUTCDate() + dias); return isoData(d);
}
export function somarMeses(iso, meses) {
  const d = parseData(iso); if (!d) return '';
  const dia = d.getUTCDate();
  d.setUTCDate(1); d.setUTCMonth(d.getUTCMonth() + meses);
  const ultimo = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate();
  d.setUTCDate(Math.min(dia, ultimo)); return isoData(d);
}
export function diffDias(a, b) {
  const da = parseData(a); const db = parseData(b);
  if (!da || !db) return null;
  return Math.round((db.getTime() - da.getTime()) / 86400000);
}
export function formatarData(iso) {
  const d = parseData(iso); if (!d) return 'data não informada';
  const p = (n) => String(n).padStart(2, '0');
  return `${p(d.getUTCDate())}/${p(d.getUTCMonth() + 1)}/${d.getUTCFullYear()}`;
}
export function moeda(v) {
  const n = Number.isFinite(v) ? v : 0;
  return n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}
export function numero(v, casas = 0) {
  const n = Number.isFinite(v) ? v : 0;
  return n.toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas });
}
export function pct(v, casas = 1) { return `${numero(v, casas)}%`; }
export function limitar(v, min, max) { return Math.min(max, Math.max(min, v)); }
export function arredondar(v, casas = 2) {
  const f = 10 ** casas; return Math.round((Number.isFinite(v) ? v : 0) * f) / f;
}
export function resultadoBase(veredito, rotulo, titulo, resumo) {
  return { ok: true, veredito, rotulo, titulo, resumo, sinais: [], acoes: [],
    listaConferencia: [], roteiro: [], alertas: [], metricas: [], textoPronto: '' };
}
export function fechar(r) {
  r.contadores = {
    graves: r.sinais.filter((s) => s.nivel === 'grave').length,
    impeditivos: r.sinais.filter((s) => s.nivel === 'impeditivo').length,
    atencoes: r.sinais.filter((s) => s.nivel === 'atencao').length,
    ok: r.sinais.filter((s) => s.nivel === 'ok').length,
  };
  return r;
}


export const CENARIOS = {
  baixo: { rotulo: 'Baixo', total: 569000 },
  central: { rotulo: 'Central', total: 866000 },
  alto: { rotulo: 'Alto', total: 1600000 },
};
export const MESES = ['out/26', 'nov/26', 'dez/26', 'jan/27', 'fev/27', 'mar/27', 'abr/27', 'mai/27', 'jun/27', 'jul/27', 'ago/27', 'set/27'];
// Curva sazonal normalizada do modelo do painel: pesos relativos por mês,
// pico em abril. E distribuição modelada e declarada, não dado observado.
export const PESOS_MES = [0.035, 0.045, 0.06, 0.085, 0.11, 0.155, 0.19, 0.14, 0.085, 0.05, 0.03, 0.015];
export function validarEntrada(e) {
  const erros = [];
  if (!e || typeof e !== 'object') return ['Entrada ausente.'];
  if (!CENARIOS[e.cenario]) erros.push('Escolha o cenário da projecao.');
  if (!['norte', 'nordeste', 'centro-oeste', 'sudeste', 'sul'].includes(e.regiao)) erros.push('Escolha a regiao de preparo.');
  if (!Number.isFinite(e.populacao) || e.populacao <= 0 || e.populacao > 100000000) erros.push('Informe a população do municipio.');
  if (!Number.isFinite(e.equipes) || e.equipes < 0 || e.equipes > 10000) erros.push('Informe o número de equipes de campo.');
  return erros;
}
export function serieMensal(cenario) {
  const total = CENARIOS[cenario].total;
  const somaPesos = PESOS_MES.reduce((a, b) => a + b, 0);
  return MESES.map((mes, i) => ({ mes, casos: Math.round(total * PESOS_MES[i] / somaPesos),
    participacao: arredondar(PESOS_MES[i] / somaPesos * 100, 1) }));
}
export function serieSemanalPico(cenario) {
  // Semana de pico em abril: 40 mil no central, faixa publicada de 25 a 90 mil.
  const fator = CENARIOS[cenario].total / CENARIOS.central.total;
  return { pico: Math.round(40000 * fator), minimo: Math.round(25000 * fator), maximo: Math.round(90000 * fator) };
}
export function rankingMeses(cenario) {
  return [...serieMensal(cenario)].sort((a, b) => b.casos - a.casos);
}
export function filtrarSerie(cenario, de, ate) {
  return serieMensal(cenario).filter((_, i) => i >= de && i <= ate);
}
export function exportarCsv(cenario) {
  const linhas = ['mês;casos_projetados;participação_pct;cenario;fonte'];
  for (const item of serieMensal(cenario)) {
    linhas.push(`${item.mes};${item.casos};${String(item.participacao).replace('.', ',')};${cenario};InfoDengue-Mosqlimate nov/2026 com distribuição mensal modelada`);
  }
  return linhas.join('\n');
}
export function avaliar(e, hoje) {
  const erros = validarEntrada(e);
  if (erros.length) return { ok: false, erros };
  const c = CENARIOS[e.cenario];
  const serie = serieMensal(e.cenario);
  const picoMes = rankingMeses(e.cenario)[0];
  const semana = serieSemanalPico(e.cenario);
  const casos2026 = 544358;
  const variacao = arredondar((c.total / casos2026 - 1) * 100, 1);
  const por100k = arredondar(c.total / 216000000 * 100000, 0);
  const esperadoMunicipio = Math.round(e.populacao * c.total / 216000000);
  const porEquipe = e.equipes > 0 ? Math.round(esperadoMunicipio / e.equipes) : null;
  const r = resultadoBase(e.cenario === 'alto' ? 'grave' : 'atencao',
    `Cenário ${c.rotulo.toLowerCase()}: ${numero(c.total)} casos`,
    `CENÁRIO ${c.rotulo.toUpperCase()} DA TEMPORADA`,
    `Dashboard da temporada 2026-2027: projecao de ${numero(c.total)} casos provaveis no cenário ${c.rotulo.toLowerCase()}, dentro do intervalo publicado de 569 mil a 1,6 milhao, com pico em abril de 2027. A projeção principal não inclui o efeito do El Nino nem o da vacina, e e isso que o gestor precisa ver junto do número central. Para um municipio de ${numero(e.populacao)} habitantes, a participação proporcional seria de cerca de ${numero(esperadoMunicipio)} casos na temporada, apenas como ordem de grandeza de preparo.`);
  r.metricas = [
    { rotulo: 'Casos projetados', valor: numero(c.total), contexto: `${pct(variacao)} contra 544.358 de 2026 até 12/12` },
    { rotulo: 'Intervalo publicado', valor: '569 mil a 1,6 mi', contexto: 'incerteza de 80% da projeção' },
    { rotulo: 'Pico mensal', valor: `${picoMes.mes}: ${numero(picoMes.casos)}`, contexto: `${pct(picoMes.participacao)} da temporada no modelo` },
    { rotulo: 'Semana de pico', valor: numero(semana.pico), contexto: `faixa de ${numero(semana.minimo)} a ${numero(semana.maximo)} por semana` },
    { rotulo: 'Ordem de grandeza local', valor: numero(esperadoMunicipio), contexto: porEquipe === null ? 'sem equipes informadas' : `${numero(porEquipe)} casos por equipe na temporada` },
    { rotulo: 'Taxa nacional implicita', valor: `${numero(por100k)} por 100 mil`, contexto: 'sobre população de referência declarada' },
  ];
  r.sinais.push(sinal('atencao', 'Número central não é promessa', 'O intervalo vai de 569 mil a 1,6 milhao. Planejar leito, equipe e inseticida so pelo número central e planejar para o cenário mais confortável, não para o provavel.', 'projecao'));
  r.sinais.push(sinal('grave', 'El Nino fora da projeção principal', 'A projeção não incorpora o possível efeito do super El Nino previsto, que tende a favorecer a transmissao no Sul e no Sudeste. A recomendação registrada e tratar o fenomeno como gatilho de contingencia.', 'elnino'));
  r.sinais.push(sinal('ok', '2026 caiu, temporada pede preparo', 'Foram 544.358 casos provaveis de 04/01 a 12/12/2026, queda de 66,4% contra o mesmo período de 2025, segundo a Nota Informativa 15/2026. Queda não é fim da dengue: o pico projetado e abril de 2027.', 'nota15'));
  r.sinais.push(sinal('atencao', 'Distribuição mensal e modelo declarado', 'A fonte pública total, intervalo e pico. A repartição mês a mês deste painel e curva sazonal normalizada ao total, declarada na metodologia, para apoiar preparo. Não é dado observado nem projeção oficial mensal.', 'metodologia'));
  r.listaConferencia = [
    'Vigilancia: acompanhar boletim semanal do InfoDengue e nível de alerta do municipio.',
    'Campo: eliminar criadouros antes do pico, com mutirao nos bairros de maior historico.',
    'Rede: revisar fluxo de hidratação, triagem e leito para a semana de pico de abril.',
    'Comunicacao: campanha de quintal limpo começa em janeiro, não em abril.',
    'Contingencia: plano escrito para o cenário alto e para o efeito do El Nino.',
  ];
  r.roteiro = [
    'Janeiro: fechar plano de contingência e escala de equipes.',
    'Fevereiro e marco: intensificar controle vetorial e comunicacao.',
    'Abril: operar no pico com monitoramento semanal e ajuste de escala.',
    'Maio em diante: avaliar o que o cenário errou e registrar para a próxima temporada.',
  ];
  r.alertas = ['Painel de preparo com projeção publica. Não é boletim epidemiologico oficial nem substitui a vigilância do municipio e do estado.'];
  r.textoPronto = `Temporada de dengue 2026-2027, cenário ${c.rotulo.toLowerCase()}: ${numero(c.total)} casos projetados, intervalo de 569 mil a 1,6 milhao, pico em abril de 2027 com cerca de ${numero(semana.pico)} casos na semana de pico. Projeção sem El Nino e sem vacina: contingencia necessaria.`;
  r.detalhe = { serie, semana, esperadoMunicipio, porEquipe, variacao };
  return fechar(r);
}
