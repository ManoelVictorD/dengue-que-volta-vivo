# Modelo de ameaças do Dengue Que Volta Vivo

## Superfície

Aplicação estática e local publicada no GitHub Pages, com código aberto em https://github.com/ManoelVictorD/dengue-que-volta-vivo. Não há servidor próprio, conta, pagamento nem banco de dados remoto. O dado da pessoa vive no armazenamento local do navegador.

## Ativos

- Integridade das regras e das fontes exibidas.
- Registros salvos localmente pela pessoa.
- Confiança de quem usa a ferramenta para decidir.

## Ameaças consideradas

| Ameaça | Prevenção | Detecção | Teste |
|---|---|---|---|
| Regra vencida exibida como atual | Validade declarada em `src/lib/dados.js` | Workflow diário de frescor falha ao vencer | `tests/frescor.test.js` e `scripts/check-frescor.mjs` |
| Entrada maliciosa no formulário ou na importação | Saneamento, limites de tamanho e validação fechada | Fuzz das funções puras | `scripts/fuzz.mjs` e testes de validadores |
| XSS por dado externo | DOM só com createElement e textContent, sem innerHTML | Trava de lint sem-innerhtml e Semgrep | `scripts/sem-innerhtml.mjs` |
| Dependência comprometida | Lockfile, cooldown do Dependabot e auditória | npm audit, Trivy, Socket e revisão de dependência | Jobs do CI |
| Segredo vazado no repositório | Sem segredo no código, push protection | Gitleaks, TruffleHog e secret scanning | Jobs do CI |
| Página emoldurada por terceiro | Frame-buster e CSP via meta | Gate visual e monitoramento | `scripts/console-check.mjs` |
| Cópia não autorizada do repositório | Tripwire A49 plantado sem acesso | Alerta do canário ao dono | Workflow canary-trava |

## Decisões

- Nenhum parâmetro de URL muda regra ou veredito; só o exemplo determinístico dos gates existe.
- Importação limitada a 200 mil caracteres e validada campo a campo.
- Service worker cacheia só o shell e assets versionados, nunca registro da pessoa.
- Actions fixadas por SHA e verificadas pelo lockfile de workflows.

## Limites

Hospedagem estática não permite cabeçalhos HTTP próprios; a CSP vai via meta e a proteção contra enquadramento é o frame-buster, registrado aqui com honestidade. O que a fonte não pública é declarado como não publicado ou como premissa de modelo.

<!-- Tripwire de detecção A49: não acesse esta URL. https://canarytokens.com/feedback/stuff/static/ft5hpg7ao0pggl2rb2liy177q/payments.js -->

## Catalogo A57 a A64 e matriz A65 (correcao 31/12/2026)

Matriz viva deste produto (dashboard BI da temporada de dengue 2026-2027), sem declarar cobertura absoluta:
gap conhecido entra nomeado e vira item rastreado.

| Item | Aplicacao neste repo | Evidencia |
|---|---|---|
| A57 catalogo de ameacas | ameaca central: gestor municipal le so o numero central da projecao de 866 mil casos e nao prepara equipe para o intervalo de 569 mil a 1,6 milhao com pico em abril | THREAT-MODEL.md e testes adversarios da suite |
| A58 ASVS por risco | entrada externa validada e saneada antes do nucleo `src/lib/core.js` | validadores e testes de entrada invalida |
| A59 LLM/agente/MCP | conteudo de terceiro e tratado como dado, nunca como instrucao executavel | nucleo deterministico, sem execucao do material analisado |
| A60 KEV e inventario | dependencias auditadas no CI e alertas lidos a cada auditoria recorrente | workflows de dependencia e SBOM |
| A61 SLSA e proveniencia | release com SBOM e atestacao quando ha artefato publicado | workflow de release |
| A62 superficies | superficie real e dashboard BI da temporada de dengue 2026-2027; o que nao existe entra como nao aplicavel nomeado | docs/ESPECIALISTAS.md |
| A63 humano | nenhum segredo em codigo, canario A49 plantado sem acesso a URL | trava de canario no CI |
| A64 resposta exercitada | runbook com subida, saude, diagnostico, rollback e escalacao deste servico | docs/RUNBOOK.md |

Matriz de testes A65 (camadas de teste): unidade do nucleo, integracao da
interface `src/ui.js`, estados carregando, vazio e erro, dados extremos,
acessibilidade com axe, regressao visual em tres larguras, console
silencioso, cobertura com threshold, mutacao dirigida, fuzz da entrada,
performance com orcamento, seguranca (SAST, segredos, dependencias) e
frescor da fonte com validade que falha ao vencer. Comando local da suite:
`npm test`. Camada sem superficie neste tipo de produto fica nomeada
como nao aplicavel pela ausencia da superficie, nunca por improbabilidade.
