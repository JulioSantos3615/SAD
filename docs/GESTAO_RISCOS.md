# Gestão de Riscos e Margem de Planeamento — Projeto Nucleus (SAD)

> **Objetivo (Survival Test — Q13, Q25, Q26):** Manter visibilidade contínua sobre os 5 riscos ativos mais relevantes do projeto, com um **Risk Officer rotativo por sprint** e reserva explícita de capacidade da equipa.

---

## 1. Escala Rotativa de Risk Officer (por Sprint)

| Sprint / Fase | Período | Risk Officer Responsável | Foco Principal |
|---|---|---|---|
| Sprint 1 (Milestone 1) | Out–Nov 2026 | Júlio Santos | Recolha de dados (68 espaços) e especificação AHP |
| Sprint 2 (Milestone 2) | Nov–Dez 2026 | Ricardo Fonseca | Deploy domínio `nucleus-ahp.app`, Code Review e Survival Test |
| Sprint 3 (Entrega Final) | Dez 2026–Jan 2027 | Pedro M. | Testes de usabilidade, estabilidade pré-defesa e preparação da apresentação |

**Responsabilidades do Risk Officer do sprint:**
- Rever semanalmente os 5 riscos ativos (e respetivas GitHub Issues com label `risk`).
- Sinalizar bloqueios técnicos ou desvios de prazo com pelo menos 48h de antecedência.

---

## 2. Registo dos 5 Riscos Ativos

| ID | Risco | Prob. | Impacto | Mitigação | Plano de Contingência | Estado |
|---|---|---|---|---|---|---|
| **R1** | **Quotas ou indisponibilidade do Cloud Firestore** durante demonstração/defesa | Baixa | Alto | Leitura em cache + `empresas-data.js` (Web) e `assets/data/empresas.json` (Flutter) sincronizados | Ativação automática do fallback local já implementado em `script.js` e `EspacosFirestoreService` | Mitigado |
| **R2** | **Código legado / acoplamento excessivo em `script.js` e módulos Flutter >600L** | Média | Médio | Limpeza imediata de código morto em `script.js` (redução de 892L para ~250L) e modularização incremental em Dart | Congelar novas funcionalidades na semana anterior à defesa e focar apenas em estabilidade | Em curso (R2 Web resolvido) |
| **R3** | **Quebra de build Flutter Web (`--base-href`) ou regressão na app Android (CM)** | Média | Alto | Uso obrigatório de `flutter build web --release --base-href="/app/"` e isolamento Web com `kIsWeb` | Reverter commit via `git revert` na branch `main` (deploy automático GitHub Pages em ~1 min) | Mitigado |
| **R4** | **Sobrecarga letiva / época de exames** reduzir disponibilidade da equipa | Alta | Médio | Alocação planeada a **<= 80% da capacidade** (reserva de 20% para exames, imprevistos e correções) | Priorizar requisitos core (RF1–RF7) e adiar melhorias estéticas não críticas | Ativo |
| **R5** | **Problemas de usabilidade não detetados pela equipa** antes da defesa | Média | Médio | Execução do guião [TESTE_USABILIDADE.md](TESTE_USABILIDADE.md) com 3 a 5 utilizadores externos | Registar bloqueios críticos como GitHub Issues e corrigir antes do freeze da entrega final | Ativo |

---

## 3. Regra de Margem de Planeamento (Q13)
- Em semanas de exames ou entregas de outras unidades curriculares, o plano de tarefas da equipa reserva **20% de margem (buffer)** e congela alterações de risco elevado **48 horas antes da entrega/defesa**.
