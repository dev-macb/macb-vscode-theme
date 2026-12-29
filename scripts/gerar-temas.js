const fs = require('node:fs');
const path = require('node:path');
const { escuro, claro, pretoBranco } = require('../src/paleta');
const { criarTema } = require('../src/tema');

const pasta = path.join(__dirname, '..', 'themes');

const temas = {
    'macb-escuro.json': { nome: 'MacB (Escuro)', tipo: 'dark', paleta: escuro },
    'macb-claro.json': { nome: 'MacB (Claro)', tipo: 'light', paleta: claro },
    'macb-preto-branco.json': { nome: 'MacB (Preto/Branco)', tipo: 'dark', paleta: pretoBranco }
};

const gerar = (opcoes) => JSON.stringify(criarTema(opcoes), null, 4) + '\n';

if (require.main === module) {
    for (const [arquivo, opcoes] of Object.entries(temas)) {
        fs.writeFileSync(path.join(pasta, arquivo), gerar(opcoes));
        console.log(`themes/${arquivo}`);
    }
}

module.exports = { temas, gerar, pasta };
