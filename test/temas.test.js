const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { definicoesDosTemas, gerarJson, pastaDosTemas } = require('../scripts/gerar-temas');
const { contraste, distancia, sobrepor } = require('./cores');

const CONTRASTE_MINIMO_TEXTO = 4.5;
const CONTRASTE_MINIMO_GRAFICO = 3;
const CONTRASTE_MINIMO_ALTO = 6.5;
const DISTANCIA_MINIMA_ENTRE_CORES = 7.5;

for (const [arquivo, definicao] of Object.entries(definicoesDosTemas)) {
    const { paleta } = definicao;
    const emDisco = fs.readFileSync(path.join(pastaDosTemas, arquivo), 'utf8').replace(/\r\n/g, '\n');
    const tema = JSON.parse(emDisco);
    const corDoTema = (chave) => {
        assert.ok(tema.colors[chave], `falta a cor ${chave}`);
        return tema.colors[chave];
    };

    test(`${arquivo}: está atualizado com src/`, () => {
        assert.ok(emDisco === gerarJson(definicao), 'rode `npm run gerar` e inclua o resultado no commit');
    });

    test(`${arquivo}: só tem cores em hexadecimal`, () => {
        const cores = [
            ...Object.entries(tema.colors),
            ...tema.tokenColors.filter((regra) => regra.settings.foreground).map((regra) => [regra.name, regra.settings.foreground])
        ];
        for (const [chave, valor] of cores) {
            assert.match(String(valor), /^#[0-9A-F]{6}([0-9A-F]{2})?$/i, chave);
        }
    });

    test(`${arquivo}: a sintaxe é legível no editor e na linha ativa`, () => {
        for (const { name, settings } of tema.tokenColors) {
            if (!settings.foreground) continue;
            for (const fundo of ['editor.background', 'editor.lineHighlightBackground']) {
                const valor = contraste(settings.foreground, corDoTema(fundo));
                assert.ok(valor >= CONTRASTE_MINIMO_TEXTO, `${name} em ${fundo}: ${valor.toFixed(2)}`);
            }
        }
    });

    test(`${arquivo}: o texto continua legível com seleção e busca`, () => {
        for (const chave of ['editor.selectionBackground', 'editor.findMatchBackground', 'editor.findMatchHighlightBackground']) {
            const valor = contraste(paleta.texto, sobrepor(corDoTema(chave), paleta.fundo));
            assert.ok(valor >= CONTRASTE_MINIMO_TEXTO, `${chave}: ${valor.toFixed(2)}`);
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
            const valor = contraste(corDoTema(texto), corDoTema(fundo));
            assert.ok(valor >= CONTRASTE_MINIMO_TEXTO, `${texto} em ${fundo}: ${valor.toFixed(2)}`);
        }

        const hover = sobrepor(corDoTema('statusBarItem.hoverBackground'), corDoTema('statusBar.background'));
        assert.ok(contraste(corDoTema('statusBarItem.hoverForeground'), hover) >= CONTRASTE_MINIMO_TEXTO, 'barra de status com o mouse em cima');
    });

    test(`${arquivo}: cursor, bordas de destaque e foco são visíveis`, () => {
        for (const chave of ['editorCursor.foreground', 'tab.activeBorderTop', 'panelTitle.activeBorder', 'editor.findMatchBorder', 'focusBorder']) {
            const valor = contraste(corDoTema(chave), corDoTema('editor.background'));
            assert.ok(valor >= CONTRASTE_MINIMO_GRAFICO, `${chave}: ${valor.toFixed(2)}`);
        }
    });

    test(`${arquivo}: o terminal define e mantém legíveis as 16 cores ANSI`, () => {
        for (const nome of ['Black', 'Red', 'Green', 'Yellow', 'Blue', 'Magenta', 'Cyan', 'White']) {
            for (const chave of [`terminal.ansi${nome}`, `terminal.ansiBright${nome}`]) {
                // Preto em fundo escuro é discreto por convenção.
                const minimo = chave === 'terminal.ansiBlack' && tema.type === 'dark' ? CONTRASTE_MINIMO_GRAFICO : CONTRASTE_MINIMO_TEXTO;
                const valor = contraste(corDoTema(chave), corDoTema('terminal.background'));
                assert.ok(valor >= minimo, `${chave}: ${valor.toFixed(2)}`);
            }
        }
    });

    test(`${arquivo}: as cores da sintaxe não se confundem`, () => {
        const sintaxe = { ...paleta, ...paleta.sintaxe };
        const papeis = ['texto', 'comentario', 'palavraChave', 'funcao', 'tipo', 'string', 'constante', 'erro'];
        for (const [indice, a] of papeis.entries()) {
            for (const b of papeis.slice(indice + 1)) {
                const valor = distancia(sintaxe[a], sintaxe[b]);
                const estilo = (papel) => paleta.estilos?.[papel] ?? '';
                assert.ok(valor >= DISTANCIA_MINIMA_ENTRE_CORES || estilo(a) !== estilo(b), `${a} e ${b}: ${valor.toFixed(1)} e mesmo estilo`);
            }
        }
    });
}

test('a interface do Preto/Branco só usa cor nos erros e no terminal', () => {
    const { paleta } = definicoesDosTemas['macb-preto-branco.json'];
    const tema = JSON.parse(gerarJson(definicoesDosTemas['macb-preto-branco.json']));
    const cores = Object.entries(tema.colors).filter(([chave]) => !chave.startsWith('terminal.ansi'));
    for (const [chave, valor] of cores) {
        if (valor.slice(0, 7) === paleta.erro) continue;
        const [vermelho, verde, azul] = [1, 3, 5].map((inicio) => valor.slice(inicio, inicio + 2));
        assert.ok(vermelho === verde && verde === azul, `${chave} não é cinza: ${valor}`);
    }
});

test('o Contraste tem texto e sintaxe com pelo menos 6,5:1, fora o vermelho puro', () => {
    const tema = JSON.parse(gerarJson(definicoesDosTemas['macb-contraste.json']));
    const fundo = tema.colors['editor.background'];
    for (const { name, settings } of tema.tokenColors) {
        if (!settings.foreground) continue;
        const valor = contraste(settings.foreground, fundo);
        assert.ok(valor >= (name === 'Inválido' || name === 'Removido' ? CONTRASTE_MINIMO_TEXTO : CONTRASTE_MINIMO_ALTO), `${name}: ${valor.toFixed(2)}`);
    }
});

test('cada tema do package.json aponta para o próprio arquivo', () => {
    const { themes } = require('../package.json').contributes;
    const tipos = { vs: 'light', 'vs-dark': 'dark', 'hc-black': 'hc' };

    for (const { label, uiTheme, path: caminho } of themes) {
        const tema = JSON.parse(fs.readFileSync(path.join(__dirname, '..', caminho), 'utf8'));
        assert.equal(tema.name, label, caminho);
        assert.equal(tema.type, tipos[uiTheme], `${label}: uiTheme ${uiTheme}`);
    }
    assert.equal(new Set(themes.map((registro) => registro.path)).size, themes.length, 'dois temas usam o mesmo arquivo');
    assert.equal(themes.length, Object.keys(definicoesDosTemas).length, 'há tema gerado fora do package.json');
});
