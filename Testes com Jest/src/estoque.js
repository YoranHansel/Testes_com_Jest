let produtos = [];

function adicionarProduto(nome, quantidade) {
    produtos.push({nome, quantidade});
    
};

function buscarProduto(nome) {
    return produtos.find(p => p.nome == nome) || null;
};

function resetEstoque() {
    produtos = [];
};

function removerProduto(nome) {
    const idx = produtos.findIndex(p => p.nome == nome);

    if (idx == -1) throw new Error('Produto não encontrado');
        
     produtos.splice(idx, 1);
};

module.exports = { adicionarProduto,buscarProduto, resetEstoque, removerProduto};

