// Contas de cor usadas nos testes: contraste (WCAG 2.2) e distância perceptual (OKLab).

// Lê os canais vermelho, verde e azul de uma cor #RRGGBB, de 0 a 1.
const lerCanais = (cor) => [1, 3, 5].map((inicio) => parseInt(cor.slice(inicio, inicio + 2), 16) / 255);

// Remove a correção gama do sRGB.
const linearizar = (canal) => (canal <= 0.04045 ? canal / 12.92 : ((canal + 0.055) / 1.055) ** 2.4);

// Mistura uma cor com transparência (#RRGGBBAA) sobre um fundo opaco.
function sobrepor(cor, fundo) {
    const opacidade = cor.length === 9 ? parseInt(cor.slice(7), 16) / 255 : 1;
    const canaisDoFundo = lerCanais(fundo);
    const mistura = lerCanais(cor).map((canal, indice) =>
        Math.round((canal * opacidade + canaisDoFundo[indice] * (1 - opacidade)) * 255)
    );
    return '#' + mistura.map((canal) => canal.toString(16).padStart(2, '0')).join('').toUpperCase();
}

function luminancia(cor) {
    const [vermelho, verde, azul] = lerCanais(cor).map(linearizar);
    return 0.2126 * vermelho + 0.7152 * verde + 0.0722 * azul;
}

function contraste(texto, fundo) {
    const [menor, maior] = [luminancia(texto), luminancia(fundo)].sort((a, b) => a - b);
    return (maior + 0.05) / (menor + 0.05);
}

// Converte para OKLab; l, m e s são as respostas dos três cones do olho.
function paraOklab(cor) {
    const [vermelho, verde, azul] = lerCanais(cor).map(linearizar);
    const l = Math.cbrt(0.4122214708 * vermelho + 0.5363325363 * verde + 0.0514459929 * azul);
    const m = Math.cbrt(0.2119034982 * vermelho + 0.6806995451 * verde + 0.1073969566 * azul);
    const s = Math.cbrt(0.0883024619 * vermelho + 0.2817188376 * verde + 0.6299787005 * azul);
    return [
        0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
        1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
        0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s
    ];
}

function distancia(primeiraCor, segundaCor) {
    const primeira = paraOklab(primeiraCor);
    const segunda = paraOklab(segundaCor);
    return 100 * Math.hypot(...primeira.map((valor, indice) => valor - segunda[indice]));
}

module.exports = { sobrepor, contraste, distancia };
