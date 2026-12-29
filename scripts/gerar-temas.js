const fs = require('node:fs');
const path = require('node:path');
const { escuro, claro, pretoBranco, contraste } = require('../src/paleta');
const { criarTema } = require('../src/tema');

const pastaDosTemas = path.join(__dirname, '..', 'themes');

const definicoesDosTemas = {
    'macb-escuro.json': { nome: 'MacB (Escuro)', tipo: 'dark', paleta: escuro },
    'macb-claro.json': { nome: 'MacB (Claro)', tipo: 'light', paleta: claro },
    'macb-preto-branco.json': { nome: 'MacB (Preto/Branco)', tipo: 'dark', paleta: pretoBranco },
    'macb-contraste.json': { nome: 'MacB (Contraste)', tipo: 'hc', paleta: contraste }
};

const gerarJson = (definicao) => JSON.stringify(criarTema(definicao), null, 4) + '\n';

function gravarTemas() {
    for (const [arquivo, definicao] of Object.entries(definicoesDosTemas)) {
        fs.writeFileSync(path.join(pastaDosTemas, arquivo), gerarJson(definicao));
        console.log(`themes/${arquivo}`);
    }
}

if (require.main === module) {
    gravarTemas();
}

module.exports = { definicoesDosTemas, gerarJson, pastaDosTemas };
