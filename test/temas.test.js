const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { temas, gerar, pasta } = require('../scripts/gerar-temas');
const { contraste, distancia, sobrepor } = require('./cores');

const TEXTO = 4.5;
const GRAFICO = 3;

test('as contas de cor batem com valores conhecidos', () => {
    assert.equal(contraste('#000000', '#FFFFFF').toFixed(2), '21.00');
    assert.equal(contraste('#777777', '#FFFFFF').toFixed(2), '4.48');
    assert.equal(sobrepor('#00000080', '#FFFFFF'), '#7F7F7F');
    assert.equal(distancia('#2850B8', '#2850B8'), 0);
});

for (const [arquivo, opcoes] of Object.entries(temas)) {
    const { paleta } = opcoes;
    const emDisco = fs.readFileSync(path.join(pasta, arquivo), 'utf8').replace(/\r\n/g, '\n');
    const tema = JSON.parse(emDisco);
    const cor = (chave) => {
        assert.ok(tema.colors[chave], `falta a cor ${chave}`);
        return tema.colors[chave];
    };

    test(`${arquivo}: está atualizado com src/`, () => {
        assert.ok(emDisco === gerar(opcoes), 'rode `npm run gerar` e inclua o resultado no commit');
    });

    test(`${arquivo}: só tem cores em hexadecimal`, () => {
        const cores = [
            ...Object.entries(tema.colors),
            ...tema.tokenColors.filter((r) => r.settings.foreground).map((r) => [r.name, r.settings.foreground])
        ];
        for (const [chave, valor] of cores) {
            assert.match(String(valor), /^#[0-9A-F]{6}([0-9A-F]{2})?$/i, chave);
        }
    });

    test(`${arquivo}: a sintaxe é legível no editor e na linha ativa`, () => {
        for (const { name, settings } of tema.tokenColors) {
            if (!settings.foreground) continue;
            for (const fundo of ['editor.background', 'editor.lineHighlightBackground']) {
                const valor = contraste(settings.foreground, cor(fundo));
                assert.ok(valor >= TEXTO, `${name} em ${fundo}: ${valor.toFixed(2)}`);
            }
        }
    });

    test(`${arquivo}: o texto continua legível com seleção e busca`, () => {
        for (const chave of ['editor.selectionBackground', 'editor.findMatchBackground', 'editor.findMatchHighlightBackground']) {
            const valor = contraste(paleta.texto, sobrepor(cor(chave), paleta.fundo));
            assert.ok(valor >= TEXTO, `${chave}: ${valor.toFixed(2)}`);
        }
    });

    test(`${arquivo}: os textos da interface são legíveis`, () => {
        const pares = [
            ['foreground', 'sideBar.background'],
            ['descriptionForeground', 'editorWidget.background'],
            ['activityBarBadge.foreground', 'activityBarBadge.background'],
            ['badge.foreground', 'badge.background'],
            ['button.foreground', 'button.background'],
            ['button.foreground', 'button.hoverBackground'],
            ['button.secondaryForeground', 'button.secondaryHoverBackground'],
            ['editorInlayHint.foreground', 'editorInlayHint.background'],
            ['editorLineNumber.activeForeground', 'editor.lineHighlightBackground'],
            ['editorLineNumber.foreground', 'editor.background'],
            ['editorSuggestWidget.focusHighlightForeground', 'editorSuggestWidget.selectedBackground'],
            ['editorSuggestWidget.highlightForeground', 'editorSuggestWidget.background'],
            ['gitDecoration.ignoredResourceForeground', 'sideBar.background'],
            ['gitDecoration.modifiedResourceForeground', 'sideBar.background'],
            ['input.placeholderForeground', 'input.background'],
            ['list.activeSelectionForeground', 'list.activeSelectionBackground'],
            ['list.highlightForeground', 'sideBar.background'],
            ['list.inactiveSelectionForeground', 'list.inactiveSelectionBackground'],
            ['menu.foreground', 'menu.background'],
            ['menu.selectionForeground', 'menu.selectionBackground'],
            ['panelTitle.inactiveForeground', 'panel.background'],
            ['statusBar.debuggingForeground', 'statusBar.debuggingBackground'],
            ['statusBar.foreground', 'statusBar.background'],
            ['tab.activeForeground', 'tab.activeBackground'],
            ['tab.inactiveForeground', 'tab.inactiveBackground'],
            ['tab.inactiveForeground', 'tab.hoverBackground'],
            ['titleBar.inactiveForeground', 'titleBar.inactiveBackground']
        ];
        for (const [texto, fundo] of pares) {
            const valor = contraste(cor(texto), cor(fundo));
            assert.ok(valor >= TEXTO, `${texto} em ${fundo}: ${valor.toFixed(2)}`);
        }

        const hover = sobrepor(cor('statusBarItem.hoverBackground'), cor('statusBar.background'));
        assert.ok(contraste(cor('statusBarItem.hoverForeground'), hover) >= TEXTO, 'barra de status com o mouse em cima');
    });

    test(`${arquivo}: cursor, bordas de destaque e foco são visíveis`, () => {
        for (const chave of ['editorCursor.foreground', 'tab.activeBorderTop', 'panelTitle.activeBorder', 'editor.findMatchBorder', 'focusBorder']) {
            const valor = contraste(cor(chave), cor('editor.background'));
            assert.ok(valor >= GRAFICO, `${chave}: ${valor.toFixed(2)}`);
        }
    });

    test(`${arquivo}: o terminal define e mantém legíveis as 16 cores ANSI`, () => {
        for (const nome of ['Black', 'Red', 'Green', 'Yellow', 'Blue', 'Magenta', 'Cyan', 'White']) {
            for (const chave of [`terminal.ansi${nome}`, `terminal.ansiBright${nome}`]) {
                // Preto em fundo escuro é discreto por convenção.
                const minimo = chave === 'terminal.ansiBlack' && tema.type === 'dark' ? GRAFICO : TEXTO;
                const valor = contraste(cor(chave), cor('terminal.background'));
                assert.ok(valor >= minimo, `${chave}: ${valor.toFixed(2)}`);
            }
        }
    });

    test(`${arquivo}: as cores da sintaxe não se confundem`, () => {
        const papeis = ['texto', 'comentario', 'palavraChave', 'funcao', 'tipo', 'string', 'constante', 'erro'];
        for (const [i, a] of papeis.entries()) {
            for (const b of papeis.slice(i + 1)) {
                const valor = distancia(paleta[a], paleta[b]);
                const estilo = (papel) => paleta.estilos?.[papel] ?? '';
                assert.ok(valor >= 7.5 || estilo(a) !== estilo(b), `${a} e ${b}: ${valor.toFixed(1)} e mesmo estilo`);
            }
        }
    });
}

test('o Preto/Branco só usa cor nos erros e no terminal', () => {
    const { paleta } = temas['macb-preto-branco.json'];
    const tema = JSON.parse(gerar(temas['macb-preto-branco.json']));
    const cores = [
        ...Object.entries(tema.colors).filter(([chave]) => !chave.startsWith('terminal.ansi')),
        ...tema.tokenColors.map((r) => [r.name, r.settings.foreground]).filter(([, valor]) => valor)
    ];
    for (const [chave, valor] of cores) {
        if (valor.slice(0, 7) === paleta.erro) continue;
        const [r, g, b] = [1, 3, 5].map((i) => valor.slice(i, i + 2));
        assert.ok(r === g && g === b, `${chave} não é cinza: ${valor}`);
    }
});

test('cada tema do package.json aponta para o próprio arquivo', () => {
    const { themes } = require('../package.json').contributes;
    const tipos = { vs: 'light', 'vs-dark': 'dark' };

    for (const { label, uiTheme, path: caminho } of themes) {
        const tema = JSON.parse(fs.readFileSync(path.join(__dirname, '..', caminho), 'utf8'));
        assert.equal(tema.name, label, caminho);
        assert.equal(tema.type, tipos[uiTheme], `${label}: uiTheme ${uiTheme}`);
    }
    assert.equal(new Set(themes.map((t) => t.path)).size, themes.length, 'dois temas usam o mesmo arquivo');
    assert.equal(themes.length, Object.keys(temas).length, 'há tema gerado fora do package.json');
});
