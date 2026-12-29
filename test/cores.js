// Contas de cor usadas nos testes: contraste (WCAG 2.2) e distância perceptual (OKLab).

const canais = (cor) => [1, 3, 5].map((i) => parseInt(cor.slice(i, i + 2), 16) / 255);
const linear = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);

// Mistura uma cor com transparência (#RRGGBBAA) sobre um fundo opaco.
function sobrepor(cor, fundo) {
    const a = cor.length === 9 ? parseInt(cor.slice(7), 16) / 255 : 1;
    const f = canais(fundo);
    const mistura = canais(cor).map((v, i) => Math.round((v * a + f[i] * (1 - a)) * 255));
    return '#' + mistura.map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase();
}

function luminancia(cor) {
    const [r, g, b] = canais(cor).map(linear);
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contraste(texto, fundo) {
    const [menor, maior] = [luminancia(texto), luminancia(fundo)].sort((a, b) => a - b);
    return (maior + 0.05) / (menor + 0.05);
}

function oklab(cor) {
    const [r, g, b] = canais(cor).map(linear);
    const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
    const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
    const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
    return [
        0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
        1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
        0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s
    ];
}

function distancia(a, b) {
    const [x, y] = [oklab(a), oklab(b)];
    return 100 * Math.hypot(...x.map((v, i) => v - y[i]));
}

module.exports = { sobrepor, contraste, distancia };
