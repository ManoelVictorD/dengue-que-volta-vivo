# Operacao do dashboard da temporada de dengue

## Como a pagina sobe
Publicacao pelo workflow de Pages a partir da main, depois de `npm test` e
`npm run build` verdes. O dashboard e estatico: cenarios, serie mensal,
ranking e tabela exportavel nascem dos dados versionados em `src/lib/`, sem
servidor proprio. Subir versao nova com projecao trocada exige fonte e data
novas declaradas na aba de metodologia, nunca numero solto.

## Saude do servico
Uptime horario confere titulo e security.txt. Saude de dado e outra coisa: o
gate de frescor falha quando a validade de 31/03/2027 vence ou quando a
fonte da projecao muda sem reconferencia. Dashboard no ar com dado vencido e
incidente, nao sucesso.

## Diagnostico quando o numero estranha
Confira primeiro qual cenario esta selecionado: o intervalo vai de 569 mil a
1,6 milhao de casos e o valor central de 866 mil nao e promessa. Depois
confira regiao, populacao e equipes do formulario, que mudam o plano de
preparo sem mudar a projecao nacional. Erro de leitura do gestor se corrige
na interface, nao escondendo o intervalo.

## Rollback da projecao
Se uma fonte for retratada, reverta o commit de dados e republice a versao
anterior da pagina; o rollback precisa manter a nota metodologica antiga
visivel ate a nova fonte ser conferida. Nunca apague a serie anterior sem
registrar o motivo no CHANGELOG.

## Escalacao
Responsavel: Manoel Victor Duarte, contato pelo GitHub e SECURITY.md.
Divergencia com InfoDengue/Fiocruz ou com a Nota Informativa 15/2026 escala
antes de qualquer republicacao, porque gestor municipal decide equipe com
esse painel.
