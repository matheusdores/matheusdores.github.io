# Site pessoal (portfólio + blog)

Feito com [Eleventy](https://www.11ty.dev/) e publicado no GitHub Pages por GitHub Actions.

## Publicar
1. Crie o repositório **matheusdores.github.io** (público) e envie estes arquivos para a branch `main`.
2. Em *Settings → Pages → Build and deployment → Source*, escolha **GitHub Actions**.
3. Após o primeiro workflow, o site fica em https://matheusdores.github.io

## Editar
- `src/_data/site.json`: nome, LinkedIn, e-mail e link do currículo (campos vazios ficam ocultos).
- `src/_data/profile.json`: cargo, certificações, experiência, formação e tecnologias.
- `src/_data/projects.json`: projetos (aparecem na aba Projetos; `"featured": true` leva à página inicial).
- `src/posts/*.md`: um arquivo por post, com `title`, `date`, `resumo` e `tags`.

## Rodar localmente
```
npm install
npm start
```
