# Procedimento de Controlo de Alterações e Garantia de Qualidade (QA)

> **Objetivo (Survival Test — Q11, Q20, Q24):** Estabelecer um fluxo leve, escrito e rastreável para alterações de âmbito, correções de defeitos e validação de qualidade, adequado a uma equipa de **3 elementos** (Ricardo Fonseca, Júlio Santos, Pedro M.).

---

## 1. Fluxo de Controlo de Alterações (Change Control)
1. **Registo:** Qualquer nova funcionalidade, alteração de critério AHP ou correção detetada no Code Review deve ser registada como uma **GitHub Issue** usando os templates em `.github/ISSUE_TEMPLATE/`:
   - `change_request.md` — Pedido de alteração de âmbito / melhoria;
   - `bug_report.md` — Defeito encontrado em produção ou testes;
   - `risk.md` — Novo risco ou atualização de risco ativo.
2. **Aprovação pela Equipa:** Como equipa de 3 pessoas, alterações de âmbito ou alterações que afetem simultaneamente o portal Web e a app Android (CM) requerem concordância de pelo menos **2 dos 3 elementos** na Issue/PR.
3. **Implementação Isolada:** Criar branch dedicada a partir de `main` (ex.: `fix/script-cleanup`, `feat/usability-tweaks`).
4. **Pull Request & Revisão por Par:** Abrir PR usando `.github/PULL_REQUEST_TEMPLATE.md`, associando a Issue (`Closes #N`). Outro elemento da equipa revê o diff antes do merge em `main`.

---

## 2. Checklist Mínima de Garantia de Qualidade (QA) antes do Merge
- [ ] **Análise estática Flutter:** `flutter analyze --no-pub` termina com **0 issues** (quando há alterações em `cm/lib/`).
- [ ] **Build Web correta:** `flutter build web --release --base-href="/app/"` e confirmação de `<base href="/app/">` em `app/index.html`.
- [ ] **Isolamento Web vs Mobile (CM):** Alterações específicas da Web protegidas com `kIsWeb` para não quebrar a app Android.
- [ ] **Verificação funcional pós-deploy:** Testar `https://nucleus-ahp.app` e `https://nucleus-ahp.app/nucleus.html` em janela anónima (`Ctrl+Shift+N`) após o workflow `pages-build-deployment` ficar verde.
- [ ] **Consistência de dados:** Verificar que os 9 critérios AHP (Recepcionista binário, escalas 1–4 e 1–9, e custos) estão coerentes entre `index.html`, `script.js` e `ahp_service.dart`.

---

## 3. Rastreabilidade de Correções do Code Review (2.ª Milestone)
| Ref. Code Review | Descrição | Estado |
|---|---|---|
| CR-VIII.1 / I | Correção `<base href="/app/">`, iframe relativo e fecho de aba em `nucleus.html` | Concluído (`58d12b1`, `f5eeff5`) |
| CR-VIII.1 / II | Cabeçalho full-width apenas na Web (`kIsWeb`) em `ecra_principal.dart` | Concluído (`f5eeff5`) |
| CR-VIII.1 / III | Limpeza de código morto em `site/script.js` e null-checks no DOM | Concluído neste ciclo |
| CR-VIII.1 / IV | Constantes nomeadas e tolerância epsilon em `ahp_service.dart` | Planeado (Sprint 3) |
| CR-VIII.1 / V–VI | Helper `_executarCrud` em `ahp_controller.dart` e decomposição de módulos >600L | Planeado (Sprint 3) |
