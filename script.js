let carrinho = [];
function adicionarAoCarrinho(nome, preco) {
    carrinho.push({ nome, preco });
    atualizarCarrinho();
}

function atualizarCarrinho() {
    const lista = document.getElementById('lista-carrinho');
    lista.innerHTML = '';
    let total = 0;
    carrinho.forEach((item, index) => {
        total += item.preco;
        const li = document.createElement('li');
        li.textContent = `${item.nome} - R$ ${item.preco.toFixed(2)}`;
        // Botão para remover item
        const btn = document.createElement('button');
        btn.textContent = 'Remover';
        btn.onclick = () => {
            carrinho.splice(index, 1);
            atualizarCarrinho();
        };
        li.appendChild(btn);
        lista.appendChild(li);
    });
    document.getElementById('total-carrinho').textContent = total.toFixed(2);
}

function finalizarCompra() {
    if (carrinho.length === 0) {
        alert('Seu carrinho está vazio!');
        return;
    }
    alert('Compra finalizada! Obrigado pela preferência.');
    carrinho = [];
    atualizarCarrinho();
}