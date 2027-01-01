# Especialistas e vereditos do Dengue Que Volta Vivo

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

## Arsenal aplicado: referencia, decisão e evidência

Arsenal e para aplicar, não para colecionar. Cada referência abaixo foi
estudada no arsenal de referências GitHub, incluindo a varredura de
31/12/2026 com 35 referências novas e a fila A108, e sustentou uma
decisão visível neste produto. Referência pertinente sem aplicação
reprova e corrige na mesma passada; superfície inexistente entra como
não aplicável nomeado, nunca por improbabilidade.

| Referencia estudada | Decisao que ela sustentou | Evidencia no produto |
|---|---|---|
| d3/d3 (Visualizacao de dados) | Visualizacao sob medida com gramatica propria: serie mensal, ranking, distribuição e mapa esquematico de preparo | dashboard em src/ui.js com abas, filtros cruzando gráficos e drill-down por mês |
| c3js/c3 (A108, 2026-12-31) | Grafico legível para gestor: eixo, rótulo e valor sempre juntos, sem depender de cor sozinha | barras com rótulo e valor em texto; tabela detalhada ordenável e CSV exportável |
| spiculedata/saiku (A108, 2026-12-31) | BI de verdade e não card solto: multiplas visoes, KPI com variação, comparativo entre cenarios e metodologia declarada | docs/DASHBOARD.md item a item da ordem de BI nível hard; metodologia e fontes no painel |
| zcreativelabs/react-simple-maps (A108, 2026-12-31) | Mapa esquematico honesto: frente de preparo por regiao, sem inventar caso regional que a fonte não pública | mapa de preparo declarado como modelo em src/ui.js e docs/DASHBOARD.md |

## Verificação

Os gates do repositório cobrem lint, design, código morto, links, tipos, testes com coverage, fuzz, build, console silencioso, axe, regressão visual, performance, segredos, SAST e dependências. O resultado de cada rodada fica no CI do HEAD publicado e no log do lote.

## Limite honesto

Este documento descreve o recorte entregue e não promete o que a ferramenta não faz. Quando uma superfície não existe neste tipo de produto, ela é declarada como não aplicável pela ausência da superfície, nunca por improbabilidade.

## Vereditos ESP-01 a ESP-21 (correcao 31/12/2026)

Referencia, decisao e evidencia por disciplina, amarrados a arvore publicada e ao CI do HEAD. N/A somente por superficie inexistente nomeada.

| Especialista | Disciplina | Veredito | Evidencia ou motivo |
|---|---|---|---|
| ESP-01 | Produto e requisitos | PASSA | dor e recorte declarados: gestor municipal le so o numero central da projecao de 866 mil casos e nao prepara equipe para o intervalo de 569 mil a 1,6 milhao com pico em abril |
| ESP-02 | Arquitetura de software | PASSA | nucleo puro em `src/lib/core.js`, interface fina em `src/ui.js`, contrato unico |
| ESP-03 | UX, UI e design system | PASSA | identidade de sala de situacao sanitaria com serie mensal, ranking e mapa esquematico de preparo, tokens versionados, docs/DESIGN.md |
| ESP-04 | Front-end | PASSA | renderizacao sem innerHTML de dado externo, CSP fechada, foco visivel e alvos de 44 px |
| ESP-05 | Back-end e API | PASSA | validacao e recusa no nucleo `src/lib/core.js`, erro legivel sem vazar detalhe interno |
| ESP-06 | Dados e BI | PASSA | fonte com data e validade, numero nao publicado nunca vira zero inventado, frescor que falha ao vencer |
| ESP-07 | Mobile e PWA | PASSA | responsivo de 320 a 1920 px, manifesto e capturas de celular no gate visual |
| ESP-08 | Desktop | N/A | sem aplicativo desktop empacotado: superficie inexistente, dashboard web cobre o uso |
| ESP-09 | IoT e embarcados | N/A | sem firmware nem hardware: superficie inexistente |
| ESP-10 | Cloud, DevOps e SRE | PASSA | workflows por SHA com actions.lock, Pages, uptime, SLO numerico e rollback com drill |
| ESP-11 | Seguranca ofensiva | PASSA | fuzz da entrada, canario A49 plantado sem acesso, material de terceiro nunca executado |
| ESP-12 | Seguranca defensiva e AppSec | PASSA | THREAT-MODEL.md, CodeQL, segredos, dependencias e ZAP baseline no CI |
| ESP-13 | Privacidade, LGPD e governanca de IA Aplicada | PASSA | sem coleta alem do necessario, PRIVACY.md, dado do usuario nao sai sem acao dele |
| ESP-14 | QA e testes | PASSA | unidade, integracao, estados, cobertura com threshold, mutacao, fuzz e regressao visual |
| ESP-15 | Performance | PASSA | orcamento de peso medido em script proprio, abaixo do teto declarado |
| ESP-16 | Acessibilidade | PASSA | axe sem critical nem serious, contraste AA, forced-colors, movimento reduzido e skip link |
| ESP-17 | Codigo limpo e higiene | PASSA | lint e typecheck no CI, sem travessao visivel e sem TODO orfao |
| ESP-18 | Documentacao e DX | PASSA | README com exemplo, SECURITY.md, CHANGELOG.md, CONTRIBUTING.md e runbook de operacao |
| ESP-19 | Release e supply chain | PASSA | SBOM CycloneDX, actions por SHA, atestacao e Dependabot por ecossistema presente |
| ESP-20 | Observabilidade e incidente | PASSA | uptime do Pages, security.txt, issue de alerta, rollback e escalacao no runbook |
| ESP-21 | Dados, ML e IA Aplicada | PASSA | regras deterministicas sobre a fonte declarada, sem modelo opaco decidindo sozinho |
