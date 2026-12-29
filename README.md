<h1 align="center">MacB Theme</h1>
<p align="center">Leve seus códigos para fora da caixa com o tema MacB!</p>

> **English:** MacB is a VS Code color theme with three variants: a blue dark theme and a blue light theme with orange accents, and a black and white one.

## Temas

### MacB (Escuro)

![MacB Escuro](images/screenshot-escuro.png)

### MacB (Claro)

![MacB Claro](images/screenshot-claro.png)

### MacB (Preto/Branco)

Tons de cinza, com negrito e itálico para diferenciar o código. Cor apenas nos erros e no terminal.

![MacB Preto/Branco](images/screenshot-preto-branco.png)

## Instalação

1. Abra a aba de extensões no VS Code (`Ctrl+Shift+X`).
2. Procure por `MacB Theme` e clique em **Install**.
3. Abra a lista de temas (`Ctrl+K` `Ctrl+T`) e escolha uma das variantes.

Pela linha de comando:

```bash
code --install-extension dev-macb.macb-vscode-theme
```

Ou pelo [Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=dev-macb.macb-vscode-theme).

## Paleta

Azul na base e laranja só nos destaques.

| Papel | Escuro | Claro |
|---|---|---|
| Fundo | `#0E1530` | `#FFFFFF` |
| Texto | `#D5DFF2` | `#16213F` |
| Palavra-chave | `#6E9BFF` | `#2850B8` |
| Função | `#26CDE7` | `#145D69` |
| Tipo | `#9DA1CA` | `#6440FD` |
| String | `#A0C6FF` | `#033B7A` |
| Comentário | `#808599` | `#626D92` |
| Número e constante | `#FFA657` | `#B34700` |
| Destaque | `#FF8A1F` | `#D95A00` |

## Desenvolvimento

É preciso ter o [Node.js](https://nodejs.org) instalado. Não há dependências para gerar os temas ou rodar os testes.

```bash
git clone https://github.com/dev-macb/macb-vscode-theme.git
cd macb-vscode-theme
npm test
```

| Onde | O que é |
|---|---|
| `src/paleta.js` | Cores dos três temas |
| `src/tema.js` | Onde cada cor é usada |
| `themes/` | Arquivos gerados, não edite à mão |
| `test/` | Testes de contraste e consistência |

Depois de mudar algo em `src/`, rode `npm run gerar` e `npm test`.

Para ver o resultado, abra a pasta no terminal e rode:

```bash
code --extensionDevelopmentPath="$PWD"
```

Depois que a janela abrir, escolha o tema com `Ctrl+K` `Ctrl+T`.

## Contribuições

Encontrou um problema ou tem uma sugestão? [Abra uma issue](https://github.com/dev-macb/macb-vscode-theme/issues). Para enviar uma mudança, abra um pull request com os temas gerados e os testes passando.

## Licença

[MIT](LICENSE.md)
