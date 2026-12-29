// Paleta do MacB: interface azul e sintaxe com realces em azul, roxo e laranja.
// O Preto/Branco tem a interface em cinza e diferencia a sintaxe também com negrito e itálico.
// Depois de mudar uma cor aqui, rode `npm run gerar` e `npm test`.

const marca = {
    marinho: '#001752',
    azulEscuro: '#193B90',
    azul: '#2850B8',
    laranja: '#FF8A1F',
    branco: '#FFFFFF'
};

// Botões, item selecionado e contadores, iguais no Claro e no Escuro.
const destaquesDaMarca = {
    botao: marca.azul,
    botaoTexto: marca.branco,
    botaoHover: marca.azulEscuro,
    selecionado: marca.azul,
    selecionadoTexto: marca.branco,
    selecionadoRealce: '#FFD9B3',
    contador: marca.laranja,
    contadorTexto: marca.marinho
};

const escuro = {
    // Superfícies
    fundo: '#070B18',
    lateral: '#04060F',
    elevado: '#0E1428',
    linhaAtiva: '#10172E',
    borda: '#1F2949',
    selecao: '#2850B880',

    // Texto e sintaxe
    texto: '#D5DFF2',
    suave: '#8F9FC4',
    comentario: '#808599',
    palavraChave: '#B066FF',
    acento: '#6E9BFF',
    funcao: '#2E90FF',
    tipo: '#FF8A1F',
    string: '#7CC0FF',

    // Destaques
    destaque: '#FF8A1F',
    numeroLinhaAtiva: '#FF8A1F',
    constante: '#FFC233',
    busca: '#6B4426',

    ...destaquesDaMarca,

    // Estados
    erro: '#FF7B86',
    aviso: '#F5D76E',
    sucesso: '#7FD6A4',

    terminal: {
        preto: '#5F6D9A', vermelho: '#FF7B86', verde: '#7FD6A4', amarelo: '#F5D76E',
        azul: '#6E9BFF', magenta: '#C9A0F0', ciano: '#26CDE7', branco: '#D5DFF2',
        pretoClaro: '#808599', vermelhoClaro: '#FFA3AB', verdeClaro: '#A6E8C2', amareloClaro: '#FBE79E',
        azulClaro: '#A0C6FF', magentaClaro: '#DDC2F7', cianoClaro: '#7FE3F2', brancoClaro: '#FFFFFF'
    }
};

const claro = {
    // Superfícies
    fundo: '#FFFFFF',
    lateral: '#F2F5FB',
    elevado: '#FFFFFF',
    linhaAtiva: '#F2F5FB',
    borda: '#D3DBEC',
    selecao: '#A1BDDE80',

    // Texto e sintaxe
    texto: '#16213F',
    suave: '#55638A',
    comentario: '#626D92',
    palavraChave: '#7B0FE0',
    acento: '#2850B8',
    funcao: '#0058E6',
    tipo: '#B84700',
    string: '#0A3FA8',

    // Destaques. '#D95A00' tem contraste 3,88 no branco: use só em bordas e no cursor.
    destaque: '#D95A00',
    numeroLinhaAtiva: '#B34700',
    constante: '#8A5A00',
    busca: '#FFD9B3',

    ...destaquesDaMarca,

    // Estados
    erro: '#C4162A',
    aviso: '#7A6000',
    sucesso: '#1E7145',

    terminal: {
        preto: '#16213F', vermelho: '#C4162A', verde: '#1E7145', amarelo: '#7A6000',
        azul: '#2850B8', magenta: '#8A2FA8', ciano: '#00707F', branco: '#55638A',
        pretoClaro: '#626D92', vermelhoClaro: '#A81022', verdeClaro: '#165A36', amareloClaro: '#665000',
        azulClaro: '#193B90', magentaClaro: '#6F2489', cianoClaro: '#145D69', brancoClaro: '#3B4870'
    }
};

const pretoBranco = {
    // Superfícies
    fundo: '#0A0A0A',
    lateral: '#000000',
    elevado: '#161616',
    linhaAtiva: '#1A1A1A',
    borda: '#333333',
    selecao: '#FFFFFF33',

    // Texto e sintaxe
    texto: '#C8C8C8',
    suave: '#A3A3A3',
    comentario: '#858585',
    palavraChave: '#FFFFFF',
    acento: '#FFFFFF',
    funcao: '#FFFFFF',
    tipo: '#C8C8C8',
    string: '#A3A3A3',
    // Só o texto do código tem cor, a mesma do Escuro. A interface segue em cinza.
    sintaxe: {
        palavraChave: escuro.palavraChave, funcao: escuro.funcao, tipo: escuro.tipo,
        string: escuro.string, constante: escuro.constante
    },
    estilos: { comentario: 'italic', palavraChave: 'bold', tipo: 'italic' },

    // Destaques
    destaque: '#FFFFFF',
    numeroLinhaAtiva: '#FFFFFF',
    constante: '#E4E4E4',
    busca: '#4D4D4D',

    // Botões, item selecionado e contadores
    botao: '#E4E4E4',
    botaoTexto: '#0A0A0A',
    botaoHover: '#FFFFFF',
    selecionado: '#3D3D3D',
    selecionadoTexto: '#E4E4E4',
    selecionadoRealce: '#FFFFFF',
    contador: '#FFFFFF',
    contadorTexto: '#0A0A0A',

    // Estados: só o erro tem cor.
    erro: '#FF8A93',
    aviso: '#E4E4E4',
    sucesso: '#A3A3A3',

    // O terminal mantém as cores, porque quem as escolhe são os programas.
    terminal: {
        ...escuro.terminal,
        preto: '#6B6B6B', branco: '#C8C8C8', pretoClaro: '#858585', brancoClaro: '#FFFFFF'
    }
};

// Alto contraste, para telas ruins e baixa visão: preto, branco e cores puras.
// Contraste mínimo de 6,5:1 no código (4,5:1 no vermelho puro), e nada usa itálico.
const contraste = {
    // Superfícies
    fundo: '#000000',
    lateral: '#000000',
    elevado: '#000000',
    linhaAtiva: '#141414',
    borda: '#595959',
    contorno: '#FFFFFF',
    selecao: '#0000FFAA',

    // Texto e sintaxe
    texto: '#FFFFFF',
    suave: '#FFFFFF',
    comentario: '#C0C0C0',
    acento: '#00FFFF',
    palavraChave: '#FF00FF',
    funcao: '#00FFFF',
    tipo: '#FF8000',
    string: '#00FF00',
    estilos: { palavraChave: 'bold', tipo: 'bold' },

    // Destaques
    destaque: '#FFFF00',
    numeroLinhaAtiva: '#FFFF00',
    constante: '#FFFF00',
    busca: '#0000FF',

    // Botões, item selecionado e contadores
    botao: '#FFFF00',
    botaoTexto: '#000000',
    botaoHover: '#FFFFFF',
    selecionado: '#FFFF00',
    selecionadoTexto: '#000000',
    selecionadoRealce: '#0000FF',
    contador: '#FFFF00',
    contadorTexto: '#000000',

    // Estados
    erro: '#FF0000',
    aviso: '#FFFF00',
    sucesso: '#00FF00',

    terminal: {
        preto: '#808080', vermelho: '#FF0000', verde: '#00FF00', amarelo: '#FFFF00',
        azul: '#0080FF', magenta: '#FF00FF', ciano: '#00FFFF', branco: '#C0C0C0',
        pretoClaro: '#C0C0C0', vermelhoClaro: '#FF0000', verdeClaro: '#00FF00', amareloClaro: '#FFFF00',
        azulClaro: '#0080FF', magentaClaro: '#FF00FF', cianoClaro: '#00FFFF', brancoClaro: '#FFFFFF'
    }
};

module.exports = { marca, escuro, claro, pretoBranco, contraste };
