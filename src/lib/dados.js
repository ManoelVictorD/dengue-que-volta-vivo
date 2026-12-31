// dados.js - fatos, fontes e validade do Dengue Que Volta Vivo.
// Cada regra carrega fonte e data. O campo validoAte e a marca de
// frescor: o teste de frescor FALHA quando a data passa, obrigando
// reconferir as fontes. Número que a fonte não pública não e
// inventado: entra como não publicado ou como premissa declarada.

export const APP = 'dengue-que-volta-vivo';
export const NOME = "Dengue Que Volta Vivo";
export const FRESCOR = {
  atualizadoEm: '2026-12-31',
  validoAte: '2027-03-31',
};
export const CAMPOS = [
  {
    "nome": "cenario",
    "rotulo": "Cenário da projeção",
    "tipo": "select",
    "opcoes": [
      {
        "valor": "baixo",
        "rotulo": "Baixo, 569 mil casos"
      },
      {
        "valor": "central",
        "rotulo": "Central, 866 mil casos"
      },
      {
        "valor": "alto",
        "rotulo": "Alto, 1,6 milhão de casos"
      }
    ]
  },
  {
    "nome": "regiao",
    "rotulo": "Região de preparo",
    "tipo": "select",
    "opcoes": [
      {
        "valor": "norte",
        "rotulo": "Norte"
      },
      {
        "valor": "nordeste",
        "rotulo": "Nordeste"
      },
      {
        "valor": "centro-oeste",
        "rotulo": "Centro-Oeste"
      },
      {
        "valor": "sudeste",
        "rotulo": "Sudeste"
      },
      {
        "valor": "sul",
        "rotulo": "Sul"
      }
    ]
  },
  {
    "nome": "populacao",
    "rotulo": "População do município",
    "tipo": "numero"
  },
  {
    "nome": "equipes",
    "rotulo": "Equipes de campo disponíveis",
    "tipo": "numero"
  }
];
export const EXEMPLO = {
  "cenario": "central",
  "regiao": "sudeste",
  "populacao": 250000,
  "equipes": 12
};
export const REGRAS = {
  "projecao": {
    "fonte": "Desafio InfoDengue-Mosqlimate, Fiocruz e FGV, apresentado em 06/11/2026: cerca de 866 mil casos prováveis na temporada 2026-2027, intervalo de incerteza de 80% entre 569 mil e 1,6 milhão, pico em abril de 2027 com cerca de 40 mil casos na semana de pico e faixa semanal de 25 mil a 90 mil",
    "dataFonte": "2026-11-06"
  },
  "elnino": {
    "fonte": "Fiocruz e InfoDengue (novembro de 2026): a projeção principal não incorpora o possível efeito do super El Niño, que tende a favorecer a transmissão no Sul e no Sudeste e deve ser tratado como gatilho de contingência",
    "dataFonte": "2026-11-06"
  },
  "nota15": {
    "fonte": "Ministério da Saúde, Nota Informativa 15/2026 (dezembro de 2026): 544.358 casos prováveis de 04/01 a 12/12/2026, queda de 66,4% contra o mesmo período de 2025, com reforço de vigilância para 2027",
    "dataFonte": "2026-12-17"
  },
  "metodologia": {
    "fonte": "Metodologia deste painel (31/12/2026): total, intervalo e pico vêm da fonte; a distribuição mês a mês é curva sazonal normalizada ao total, declarada como modelo de preparo, e a ordem de grandeza municipal é participação proporcional sobre população de referência declarada",
    "dataFonte": "2026-12-31"
  }
};
