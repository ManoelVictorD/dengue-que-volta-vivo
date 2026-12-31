# Teste adversário interno do Dengue Que Volta Vivo

Produto do tipo BI & Dashboards, lote de 31/12/2026, row 4007 do Painel de Publicações, aprovado por Manoel em 31/12/2026 na retomada integral dos lotes nomeados.

## Dor e recorte

Projeção de 866 mil casos de dengue na temporada 2026-2027, com intervalo de 569 mil a 1,6 milhão e pico em abril/2027, sem incluir El Niño nem vacina (InfoDengue/Fiocruz e Nota Informativa 15/2026 do Ministério da Saúde, dezembro/2026), e gestor lê só o número central.

Dashboard completo da temporada de dengue 2026-2027: cenários de 569 mil a 1,6 milhão de casos, série mensal, pico de abril, ranking, tabela exportável, metodologia e plano de preparo municipal.

## Fatos deste documento

- Campos de entrada: cenario, regiao, populacao, equipes.
- Fontes com data: projecao (2026-11-06); elnino (2026-11-06); nota15 (2026-12-17); metodologia (2026-12-31).
- Dados conferidos em 31/12/2026, válidos até 31/03/2027, com mecanismo que falha ao vencer.
- Número que a fonte não pública entra como não publicado ou como premissa declarada, nunca como zero inventado.
- Tudo roda localmente, sem conta, sem telemetria e sem pedir senha, CPF ou cartão.

## Verificação

Os gates do repositório cobrem lint, design, código morto, links, tipos, testes com coverage, fuzz, build, console silencioso, axe, regressão visual, performance, segredos, SAST e dependências. O resultado de cada rodada fica no CI do HEAD publicado e no log do lote.

## Limite honesto

Este documento descreve o recorte entregue e não promete o que a ferramenta não faz. Quando uma superfície não existe neste tipo de produto, ela é declarada como não aplicável pela ausência da superfície, nunca por improbabilidade.
