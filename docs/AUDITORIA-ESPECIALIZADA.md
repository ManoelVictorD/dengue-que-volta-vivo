# Auditoria especializada do Dengue Que Volta Vivo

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

## Vereditos AUD-01 a AUD-09 (correcao 31/12/2026)

- AUD-01 design e personalidade: PASSA. Identidade de sala de situacao sanitaria com serie mensal, ranking e mapa esquematico de preparo, tokens versionados e descritor de interface conferidos contra os irmaos do lote, sem arquetipo repetido e sem paleta da consultoria; folha de contato e diferenciacao registradas em docs/DESIGN.md.
- AUD-02 layout visual: PASSA. Capturas desktop 1440, tablet 834 e celular 390 olhadas como espectador na correcao de 31/12/2026, rubrica de sobreposicao, corte e overflow sem defeito, baselines do gate visual versionadas.
- AUD-03 UX e navegacao: PASSA. Percurso exercido nos tres viewports ate o veredito sobre gestor municipal le so o numero central da projecao de 866 mil casos e nao prepara equipe para o intervalo de 569 mil a 1,6 milhao com pico em abril, com estados carregando, vazio e erro, foco visivel, teclado e alvos de toque de pelo menos 44 px.
- AUD-04 acessibilidade e performance: PASSA. Axe sem critical nem serious no gate visual, contraste AA nos tokens, forced-colors ativo no CSS e orcamento de performance medido abaixo do teto declarado.
- AUD-05 front-end e codigo: PASSA. Console zero no console-check, renderizacao sem innerHTML com dado externo, lint e typecheck verdes, estados e dados extremos cobertos por teste.
- AUD-08 arsenal aplicado: PASSA. Cadeia referencia, decisao e evidencia registrada em docs/ESPECIALISTAS.md e docs/DESIGN.md, com referencias estudadas aplicadas ao produto e anti-referencias rejeitadas nomeadas.
- AUD-09 cetico independente: PASSA. Segunda verificacao na correcao de 31/12/2026 tentou refutar cada veredito relendo detector, diff e suite local, conferiu canario presente sem acessar a URL e nenhum PASSA ficou sem evidencia da disciplina.
