## Resumo da Alteração
<!-- Descreve o que foi alterado e porquê -->

**Issue associada:** Closes #

## Tipo de Alteração
- [ ] Correção de bug
- [ ] Nova funcionalidade / melhoria
- [ ] Refatoração / limpeza de Code Review
- [ ] Documentação / gestão de projeto

## Checklist de QA antes do Merge
- [ ] Código revisto por pelo menos 1 colega da equipa
- [ ] Se houve alterações em Flutter (`cm/lib/`): `flutter analyze --no-pub` com 0 issues
- [ ] Se houve nova build Web: compilada com `flutter build web --release --base-href="/app/"`
- [ ] Alterações exclusivas da Web protegidas com `kIsWeb` (sem regressão na app Android de CM)
- [ ] Testado localmente / em janela anónima sem erros na consola do browser
