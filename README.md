# ONG AVANÇA — Entrega IV (Versionamento, Acessibilidade e Deploy)

Este pacote contém a versão final do projeto **ONG AVANÇA** preparada para a *Entrega IV*:
- Controle de versão (GitFlow) — instruções no README
- Acessibilidade: WCAG 2.1 AA (landmarks, ARIA, foco visível, navegação por teclado)
- Modo escuro + Alto contraste
- Otimizações para produção (orientações)
- Documentação técnica e checklist

## Conteúdo do repositório
- index.html
- projetos.html
- cadastro.html
- css/style.css (estilo principal + melhorias de acessibilidade)
- js/script.js (menu acessível + tema + alto contraste)
- img/ (imagens de exemplo — substitua conforme necessário)
- README.md, CHANGELOG.md, LICENSE, .gitignore

## Como usar
1. Descompacte o ZIP.
2. Abra `index.html` no navegador (ou sirva com `npx http-server` / GitHub Pages).
3. Teste alternar tema e alto contraste (botões no cabeçalho).
4. Navegue pelo site com teclado (TAB / Shift+TAB) e pressione ESC para fechar o menu.

## Deploy sugerido
- GitHub Pages (branch `main`) ou Vercel / Netlify.
- Para versões: crie tags semânticas `v1.0.0` e use Releases do GitHub.

## GitFlow sugerido (resumo)
- `main` → código de produção
- `develop` → desenvolvimento
- `feature/*` → novas funcionalidades
- `release/*` → preparação de release
- `hotfix/*` → correções em produção

## Checklist de Acessibilidade (já implementado)
- Landmarks: header, main, footer
- ARIA: aria-expanded, aria-controls, aria-pressed, aria-live
- Foco visível (`:focus-visible`)
- Alto contraste (`data-theme="contrast"`)
- Descrições em imagens (`alt`)

## Observações
- As imagens usadas são placeholders; recomendamos otimização para WebP em produção e compressão.
- Teste final com Lighthouse e leitores de tela (NVDA, VoiceOver).

