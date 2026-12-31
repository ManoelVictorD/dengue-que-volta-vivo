
// ui.js - construcao do DOM so com createElement + textContent.
// Nenhum dado externo vira HTML (baseline A87).
function el(doc, tag, classe, texto) {
  const n = doc.createElement(tag);
  if (classe) n.className = classe;
  if (texto !== undefined) n.textContent = texto;
  return n;
}
export function montarVazio(doc) {
  const caixa = el(doc, 'div', 'estado-vazio');
  caixa.append(el(doc, 'p', 'estado-titulo', 'Nenhum resultado ainda'));
  caixa.append(el(doc, 'p', '', 'Preencha o formulário ou toque em ver exemplo. O resultado aparece aqui, com fonte e data em cada sinal.'));
  return caixa;
}
export function montarCarregando(doc, mensagem) {
  const caixa = el(doc, 'div', 'estado-carregando');
  caixa.setAttribute('role', 'status');
  caixa.append(el(doc, 'p', '', mensagem || 'Carregando...'));
  return caixa;
}
export function montarErro(doc, erros) {
  const caixa = el(doc, 'div', 'estado-erro');
  caixa.setAttribute('role', 'alert');
  caixa.append(el(doc, 'p', 'estado-titulo', 'Falta conferir o formulário'));
  const lista = el(doc, 'ul', 'lista-erros');
  for (const erro of erros) lista.append(el(doc, 'li', '', erro));
  caixa.append(lista);
  return caixa;
}
const ROTULO_NIVEL = { grave: 'Grave', impeditivo: 'Bloqueia', atencao: 'Conferir', ok: 'A favor' };
export function montarSinais(doc, sinais) {
  const lista = el(doc, 'ul', 'sinais');
  for (const s of sinais) {
    const item = el(doc, 'li', `sinal sinal-${s.nivel}`);
    const topo = el(doc, 'p', 'sinal-topo');
    topo.append(el(doc, 'span', 'sinal-nivel', ROTULO_NIVEL[s.nivel] || s.nivel));
    topo.append(el(doc, 'strong', '', s.titulo));
    item.append(topo, el(doc, 'p', '', s.detalhe),
      el(doc, 'p', 'sinal-fonte', `Fonte: ${s.fonte} (fonte de ${s.dataFonte.split('-').reverse().join('/')})`));
    lista.append(item);
  }
  return lista;
}
export function montarMetricas(doc, metricas) {
  const grade = el(doc, 'div', 'metricas');
  for (const m of metricas) {
    const cartao = el(doc, 'div', 'metrica');
    cartao.append(el(doc, 'p', 'metrica-rotulo', m.rotulo),
      el(doc, 'p', 'metrica-valor', String(m.valor)));
    if (m.contexto) cartao.append(el(doc, 'p', 'metrica-contexto', m.contexto));
    grade.append(cartao);
  }
  return grade;
}
export function montarLista(doc, titulo, itens, classe) {
  const secao = el(doc, 'section', classe || 'bloco-lista');
  secao.append(el(doc, 'h3', '', titulo));
  const lista = el(doc, 'ul', '');
  for (const item of itens) lista.append(el(doc, 'li', '', item));
  secao.append(lista);
  return secao;
}
export function montarAcoes(doc, acoes) {
  const barra = el(doc, 'div', 'acoes-resultado');
  for (const [rotulo, fn] of acoes) {
    const botao = el(doc, 'button', 'botao-secundario', rotulo);
    botao.type = 'button';
    botao.addEventListener('click', fn);
    barra.append(botao);
  }
  return barra;
}
export function montarResultado(doc, entrada, resultado, callbacks, extra) {
  const cartao = el(doc, 'article', `veredito-cartao veredito-${resultado.veredito}`);
  cartao.setAttribute('aria-live', 'polite');
  cartao.append(el(doc, 'p', 'veredito-kicker', resultado.rotulo));
  cartao.append(el(doc, 'h3', 'veredito-titulo', resultado.titulo));
  cartao.append(el(doc, 'p', 'veredito-resumo', resultado.resumo));
  if (resultado.metricas.length) cartao.append(montarMetricas(doc, resultado.metricas));
  if (extra) cartao.append(extra(doc, entrada, resultado));
  cartao.append(montarSinais(doc, resultado.sinais));
  if (resultado.listaConferencia.length) {
    cartao.append(montarLista(doc, 'Lista de conferência', resultado.listaConferencia));
  }
  if (resultado.roteiro.length) {
    const secao = el(doc, 'section', 'bloco-lista');
    secao.append(el(doc, 'h3', '', 'Roteiro passo a passo'));
    const lista = el(doc, 'ol', '');
    for (const passo of resultado.roteiro) lista.append(el(doc, 'li', '', passo));
    secao.append(lista);
    cartao.append(secao);
  }
  if (resultado.textoPronto) {
    const secao = el(doc, 'section', 'bloco-texto');
    secao.append(el(doc, 'h3', '', 'Texto pronto para usar'));
    secao.append(el(doc, 'p', 'texto-pronto', resultado.textoPronto));
    cartao.append(secao);
  }
  if (resultado.alertas.length) cartao.append(montarLista(doc, 'Alertas', resultado.alertas, 'bloco-alertas'));
  cartao.append(montarAcoes(doc, [
    ['Salvar esta conferência', callbacks.onSalvar],
    ['Copiar resumo', callbacks.onCopiar],
    ['Imprimir / PDF', callbacks.onImprimir],
  ]));
  return cartao;
}
export function montarSalvos(doc, casos, callbacks) {
  if (!casos.length) {
    const caixa = el(doc, 'div', 'estado-vazio');
    caixa.append(el(doc, 'p', '', 'Nada salvo neste aparelho ainda. Salve um resultado para reabrir depois, sem conta e sem nuvem.'));
    return caixa;
  }
  const lista = el(doc, 'ul', 'lista-salvos');
  for (const caso of casos) {
    const item = el(doc, 'li', 'salvo');
    item.append(el(doc, 'span', 'salvo-rotulo', caso.rotulo));
    const abrir = el(doc, 'button', 'botao-secundario', 'Abrir');
    abrir.type = 'button';
    abrir.addEventListener('click', () => callbacks.onAbrir(caso));
    const apagar = el(doc, 'button', 'botao-secundario', 'Apagar');
    apagar.type = 'button';
    apagar.addEventListener('click', () => callbacks.onApagar(caso));
    item.append(abrir, apagar);
    lista.append(item);
  }
  return lista;
}


function barra(doc, rotulo, valor, maximo, texto) {
  const linha = el(doc, 'div', 'barra-linha');
  linha.append(el(doc, 'span', 'barra-rotulo', rotulo));
  const trilha = el(doc, 'span', 'barra-trilha');
  const preenchimento = el(doc, 'span', 'barra-preenchimento');
  preenchimento.style.width = `${Math.max(2, Math.round(valor / Math.max(maximo, 1) * 100))}%`;
  trilha.append(preenchimento);
  linha.append(trilha, el(doc, 'span', 'barra-valor', texto));
  return linha;
}

function baixarCsv(doc, nome, conteudo) {
  const blob = new Blob([conteudo], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = doc.createElement('a');
  link.href = url; link.download = nome; link.click();
  URL.revokeObjectURL(url);
}

import { CENARIOS, serieMensal, rankingMeses, exportarCsv, numero } from './lib/core.js';
export function montarExtra(doc, entrada, resultado) {
  const raiz = el(doc, 'section', 'dashboard');
  raiz.append(el(doc, 'h3', '', 'Painel completo da temporada'));
  const estado = { cenario: entrada.cenario, periodo: 'temporada', detalhe: null, ordem: 'mes' };
  const filtros = el(doc, 'div', 'filtros-bi');
  const rotuloCenario = el(doc, 'label', '', 'Cenário ');
  const selCenario = doc.createElement('select');
  selCenario.setAttribute('aria-label', 'Cenário da projeção');
  for (const [valor, c] of Object.entries(CENARIOS)) {
    const opcao = doc.createElement('option');
    opcao.value = valor; opcao.textContent = `${c.rotulo} (${numero(c.total)})`;
    if (valor === estado.cenario) opcao.selected = true;
    selCenario.append(opcao);
  }
  rotuloCenario.append(selCenario);
  const rotuloPeriodo = el(doc, 'label', '', 'Período ');
  const selPeriodo = doc.createElement('select');
  selPeriodo.setAttribute('aria-label', 'Período da série');
  for (const [valor, texto] of [['temporada', 'Temporada inteira'], ['subida', 'Subida até o pico'], ['pico', 'Meses do pico'], ['queda', 'Depois do pico']]) {
    const opcao = doc.createElement('option');
    opcao.value = valor; opcao.textContent = texto;
    selPeriodo.append(opcao);
  }
  rotuloPeriodo.append(selPeriodo);
  filtros.append(rotuloCenario, rotuloPeriodo);
  raiz.append(filtros);
  const abas = el(doc, 'div', 'abas-bi');
  abas.setAttribute('role', 'tablist');
  const painel = el(doc, 'div', 'painel-bi');
  const nomes = ['Visão geral', 'Série mensal', 'Ranking e distribuição', 'Mapa de preparo', 'Tabela e fontes'];
  const botoes = nomes.map((nome, i) => {
    const botao = el(doc, 'button', i === 0 ? 'aba ativa' : 'aba', nome);
    botao.type = 'button';
    botao.setAttribute('role', 'tab');
    botao.addEventListener('click', () => { desenhar(i); });
    abas.append(botao);
    return botao;
  });
  raiz.append(abas, painel);
  function serieFiltrada() {
    const serie = serieMensal(estado.cenario);
    if (estado.periodo === 'subida') return serie.slice(0, 7);
    if (estado.periodo === 'pico') return serie.slice(5, 8);
    if (estado.periodo === 'queda') return serie.slice(6);
    return serie;
  }
  function desenhar(aba) {
    botoes.forEach((b, i) => { b.className = i === aba ? 'aba ativa' : 'aba'; });
    painel.replaceChildren();
    const serie = serieFiltrada();
    const maximo = Math.max(...serie.map((s) => s.casos));
    if (aba === 0) {
      painel.append(el(doc, 'p', 'narrativa-bi', `No cenário ${CENARIOS[estado.cenario].rotulo.toLowerCase()}, a temporada soma ${numero(CENARIOS[estado.cenario].total)} casos projetados. O intervalo publicado vai de 569 mil a 1,6 milhão e a projeção não inclui El Niño nem vacina: contingência é parte do plano, não rodapé.`));
      const kpis = el(doc, 'div', 'metricas');
      for (const [rotulo, valor, contexto] of [
        ['Total do cenário', numero(CENARIOS[estado.cenario].total), 'temporada 2026-2027'],
        ['Contra 2026 até 12/12', `${Math.round((CENARIOS[estado.cenario].total / 544358 - 1) * 100)}%`, '544.358 casos prováveis'],
        ['Mês de pico', 'abril de 2027', 'cerca de 40 mil na semana de pico no cenário central'],
        ['Intervalo', '569 mil a 1,6 mi', 'incerteza de 80%'],
      ]) {
        const cartao = el(doc, 'div', 'metrica');
        cartao.append(el(doc, 'p', 'metrica-rotulo', rotulo), el(doc, 'p', 'metrica-valor', valor), el(doc, 'p', 'metrica-contexto', contexto));
        kpis.append(cartao);
      }
      painel.append(kpis);
      painel.append(el(doc, 'h4', '', 'Faixa de incerteza entre cenários'));
      for (const [valor, c] of Object.entries(CENARIOS)) {
        painel.append(barra(doc, c.rotulo, c.total, CENARIOS.alto.total, numero(c.total)));
      }
    } else if (aba === 1) {
      painel.append(el(doc, 'p', 'narrativa-bi', 'Série mensal modelada e normalizada ao total do cenário. Clique num mês para detalhar. A fonte pública total, intervalo e pico; a repartição mensal é modelo declarado de preparo.'));
      for (const item of serie) {
        const botao = el(doc, 'button', 'barra-botao');
        botao.type = 'button';
        botao.append(barra(doc, item.mes, item.casos, maximo, numero(item.casos)));
        botao.addEventListener('click', () => {
          estado.detalhe = item;
          desenhar(1);
        });
        painel.append(botao);
      }
      if (estado.detalhe) {
        painel.append(el(doc, 'p', 'detalhe-bi', `Detalhe de ${estado.detalhe.mes}: ${numero(estado.detalhe.casos)} casos no modelo, ${estado.detalhe.participacao}% da temporada. Média semanal aproximada de ${numero(Math.round(estado.detalhe.casos / 4.33))} casos.`));
      }
    } else if (aba === 2) {
      painel.append(el(doc, 'h4', '', 'Ranking de meses'));
      const ranking = rankingMeses(estado.cenario);
      ranking.forEach((item, i) => {
        painel.append(barra(doc, `${i + 1}. ${item.mes}`, item.casos, ranking[0].casos, `${numero(item.casos)} (${item.participacao}%)`));
      });
      painel.append(el(doc, 'h4', '', 'Distribuição da temporada'));
      const antes = serieMensal(estado.cenario).slice(0, 7).reduce((a, s) => a + s.casos, 0);
      const depois = CENARIOS[estado.cenario].total - antes;
      painel.append(barra(doc, 'Até o pico', antes, CENARIOS[estado.cenario].total, numero(antes)));
      painel.append(barra(doc, 'Depois do pico', depois, CENARIOS[estado.cenario].total, numero(depois)));
    } else if (aba === 3) {
      painel.append(el(doc, 'p', 'narrativa-bi', 'Mapa esquemático de preparo por região. A fonte não pública repartição regional desta projeção neste recorte, então o mapa mostra frente de preparo, não caso inventado por região.'));
      const grade = el(doc, 'div', 'mapa-bi');
      for (const [regiao, frente] of [
        ['Norte', 'Vigilância e acesso fluvial'], ['Nordeste', 'Mutirão de criadouros'],
        ['Centro-Oeste', 'Rede e hidratação'], ['Sudeste', 'Pico e contingência El Niño'],
        ['Sul', 'Expansão do vetor e contingência'],
      ]) {
        const celula = el(doc, 'div', regiao.toLowerCase() === entrada.regiao.replace('-', ' ') || regiao === 'Centro-Oeste' && entrada.regiao === 'centro-oeste' ? 'regiao-bi destaque' : 'regiao-bi');
        celula.append(el(doc, 'strong', '', regiao), el(doc, 'span', '', frente));
        grade.append(celula);
      }
      painel.append(grade);
    } else {
      painel.append(el(doc, 'p', 'narrativa-bi', 'Tabela detalhada do cenário escolhido. Clique no cabeçalho para ordenar e exporte em CSV para a reunião de preparo.'));
      const tabela = doc.createElement('table');
      tabela.className = 'tabela-bi';
      const cab = doc.createElement('tr');
      for (const [chave, texto] of [['mes', 'Mês'], ['casos', 'Casos projetados'], ['participacao', 'Participação']]) {
        const th = doc.createElement('th');
        const botao = el(doc, 'button', 'ordenar', texto);
        botao.type = 'button';
        botao.addEventListener('click', () => { estado.ordem = chave; desenhar(4); });
        th.append(botao);
        cab.append(th);
      }
      tabela.append(cab);
      const linhas = [...serieMensal(estado.cenario)];
      if (estado.ordem === 'casos') linhas.sort((a, b) => b.casos - a.casos);
      if (estado.ordem === 'participacao') linhas.sort((a, b) => b.participacao - a.participacao);
      for (const item of linhas) {
        const tr = doc.createElement('tr');
        for (const valor of [item.mes, numero(item.casos), `${item.participacao}%`]) {
          tr.append(el(doc, 'td', '', String(valor)));
        }
        tabela.append(tr);
      }
      painel.append(tabela);
      const exportar = el(doc, 'button', 'botao-secundario', 'Exportar CSV');
      exportar.type = 'button';
      exportar.addEventListener('click', () => baixarCsv(doc, `dengue-${estado.cenario}.csv`, exportarCsv(estado.cenario)));
      painel.append(exportar);
      painel.append(el(doc, 'p', 'metodologia-bi', 'Fontes: InfoDengue-Mosqlimate e Fiocruz, novembro de 2026; Nota Informativa 15/2026 do Ministério da Saúde, dezembro de 2026. Qualidade: total e intervalo oficiais da projeção, distribuição mensal modelada e declarada, frescor válido até a data do rodapé.'));
    }
  }
  selCenario.addEventListener('change', () => { estado.cenario = CENARIOS[selCenario.value] ? selCenario.value : estado.cenario; estado.detalhe = null; desenhar(0); });
  selPeriodo.addEventListener('change', () => { estado.periodo = ['temporada','subida','pico','queda'].includes(selPeriodo.value) ? selPeriodo.value : estado.periodo; desenhar(1); });
  desenhar(0);
  return raiz;
}
