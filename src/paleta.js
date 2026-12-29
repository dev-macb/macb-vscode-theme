// Paleta do MacB: azul na sintaxe e na interface, laranja só nos destaques.
// O Preto/Branco usa só cinzas e diferencia parte da sintaxe com negrito e itálico.
// Depois de mudar uma cor aqui, rode `npm run gerar` e `npm test`.

const marca = {
    marinho: '#001752',
    azulEscuro: '#193B90',
    azul: '#2850B8',
    azulClaro: '#A1BDDE',
    laranja: '#FF8A1F',
    branco: '#FFFFFF'
};

const escuro = {
    // Superfícies
    fundo: '#0E1530',
    lateral: '#0A1026',
    elevado: '#121A3A',
    linhaAtiva: '#131C40',
    borda: '#26325E',
    selecao: '#2850B880',

    // Texto e sintaxe
    texto: '#D5DFF2',
    suave: '#8F9FC4',
    comentario: '#808599',
    palavraChave: '#6E9BFF',
    funcao: '#26CDE7',
    tipo: '#9DA1CA',
    string: '#A0C6FF',

    // Destaques
    destaque: '#FF8A1F',
    numeroLinhaAtiva: '#FF8A1F',
    constante: '#FFA657',
    busca: '#6B4426',

    // Botões, item selecionado e contadores
    botao: marca.azul,
    botaoTexto: marca.branco,
    botaoHover: marca.azulEscuro,
    selecionado: marca.azul,
    selecionadoTexto: marca.branco,
    selecionadoRealce: '#FFD9B3',
    contador: marca.laranja,
    contadorTexto: marca.marinho,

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
    palavraChave: '#2850B8',
    funcao: '#145D69',
    tipo: '#6440FD',
    string: '#033B7A',

    // Destaques. '#D95A00' tem contraste 3,88 no branco: use só em bordas e no cursor.
    destaque: '#D95A00',
    numeroLinhaAtiva: '#B34700',
    constante: '#B34700',
    busca: '#FFD9B3',

    // Botões, item selecionado e contadores
    botao: marca.azul,
    botaoTexto: marca.branco,
    botaoHover: marca.azulEscuro,
    selecionado: marca.azul,
    selecionadoTexto: marca.branco,
    selecionadoRealce: '#FFD9B3',
    contador: marca.laranja,
    contadorTexto: marca.marinho,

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
    funcao: '#FFFFFF',
    tipo: '#C8C8C8',
    string: '#A3A3A3',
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

module.exports = { marca, escuro, claro, pretoBranco };
