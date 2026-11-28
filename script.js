// Cardápio de reserva com imagens locais
const cardapioFallback = [
    { id: 1, nome: 'X-Vini Clássico', descricao: 'Pão brioche, hambúrguer artesanal 160g, queijo cheddar, alface, tomate e molho especial da casa.', preco: 24.90, categoria: 'lanches', imagem: 'img/lanche1.jpg' },
    { id: 2, nome: 'X-Bacon Duplo', descricao: 'Dois hambúrgueres 160g, dobro de cheddar, fatias crocantes de bacon e cebola caramelizada.', preco: 32.90, categoria: 'lanches', imagem: 'img/lanche2.jpg' },
    { id: 3, nome: 'X-Frango Crispy', descricao: 'Filé de frango empanado super crocante, maionese temperada, queijo mussarela e alface americana.', preco: 26.50, categoria: 'lanches', imagem: 'img/lanche3.jpg' },
    { id: 4, nome: 'Combo Casal Vini', descricao: '2 X-Vini Clássicos + 1 Porção média de batata frita com cheddar e bacon + 2 refrigerantes lata.', preco: 64.90, categoria: 'combos', imagem: 'img/combo.jpg' },
    { id: 5, nome: 'Combo Família', descricao: '4 X-Vini Clássicos + 1 Porção grande de batata frita + 1 Refrigerante 2 Litros.', preco: 114.90, categoria: 'combos', imagem: 'img/combo.jpg' },
    { id: 6, nome: 'Batata Frita Suprema', descricao: 'Porção generosa de batatas crocantes cobertas com creme de cheddar e cubos de bacon.', preco: 22.00, categoria: 'porcoes', imagem: 'img/batata.jpg' },
    { id: 7, nome: 'Coca-Cola Lata 350ml', descricao: 'Refrigerante Coca-Cola original bem gelado.', preco: 6.00, categoria: 'bebidas', imagem: 'img/coca.jpg' },
    { id: 8, nome: 'Suco Natural de Laranja', descricao: 'Copo 500ml de suco de laranja espremido na hora.', preco: 9.50, categoria: 'bebidas', imagem: 'img/suco.jpg' }
];

let produtos = [];
let carrinho = [];
const TAXA_ENTREGA = 6.00;

const listaProdutosEl = document.getElementById('listaProdutos');
const carrinhoDrawer = document.getElementById('carrinhoDrawer');
const overlayCarrinho = document.getElementById('overlayCarrinho');
const itensCarrinhoEl = document.getElementById('itensCarrinho');
const contadorCarrinhoEl = document.getElementById('contadorCarrinho');

// Carrega produtos da API Node/MySQL ou do fallback local
async function carregarCardapio() {
    try {
        const res = await fetch('/api/produtos');
        if (res.ok) {
            produtos = await res.json();
        } else {
            produtos = cardapioFallback;
        }
    } catch (erro) {
        produtos = cardapioFallback;
    }
    renderizarProdutos('todos');
}

function renderizarProdutos(categoria) {
    const filtrados = categoria === 'todos'
        ? produtos
        : produtos.filter(p => p.categoria === categoria);

    listaProdutosEl.innerHTML = filtrados.map(prod => `
        <article class="produto-card">
            <img src="${prod.imagem}" alt="${prod.nome}">
            <div class="produto-info">
                <span class="produto-cat">${prod.categoria}</span>
                <h3>${prod.nome}</h3>
                <p>${prod.descricao}</p>
                <div class="produto-footer">
                    <span class="preco">R$ ${Number(prod.preco).toFixed(2).replace('.', ',')}</span>
                    <button class="btn-add" onclick="adicionarAoCarrinho(${prod.id})">+ Adicionar</button>
                </div>
            </div>
        </article>
    `).join('');
}

// Filtros por categoria
document.querySelectorAll('.filtro-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filtro-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderizarProdutos(btn.dataset.categoria);
    });
});

// Abrir e fechar gaveta do carrinho
document.getElementById('btnAbrirCarrinho').addEventListener('click', () => {
    carrinhoDrawer.classList.add('active');
    overlayCarrinho.classList.add('active');
});

function fecharCarrinho() {
    carrinhoDrawer.classList.remove('active');
    overlayCarrinho.classList.remove('active');
}

document.getElementById('btnFecharCarrinho').addEventListener('click', fecharCarrinho);
overlayCarrinho.addEventListener('click', fecharCarrinho);

// Funções do Carrinho
function adicionarAoCarrinho(id) {
    const produto = produtos.find(p => p.id === id);
    const existente = carrinho.find(item => item.id === id);

    if (existente) {
        existente.qtd += 1;
    } else {
        carrinho.push({ ...produto, qtd: 1 });
    }
    atualizarCarrinho();
    carrinhoDrawer.classList.add('active');
    overlayCarrinho.classList.add('active');
}

function alterarQuantidade(id, delta) {
    const item = carrinho.find(i => i.id === id);
    if (!item) return;

    item.qtd += delta;
    if (item.qtd <= 0) {
        carrinho = carrinho.filter(i => i.id !== id);
    }
    atualizarCarrinho();
}

function atualizarCarrinho() {
    const totalItens = carrinho.reduce((acc, item) => acc + item.qtd, 0);
    contadorCarrinhoEl.textContent = totalItens;

    if (carrinho.length === 0) {
        itensCarrinhoEl.innerHTML = '<p class="carrinho-vazio">Seu carrinho está vazio. Escolha um lanche delicioso!</p>';
        document.getElementById('valorSubtotal').textContent = 'R$ 0,00';
        document.getElementById('valorTotal').textContent = 'R$ 0,00';
        return;
    }

    itensCarrinhoEl.innerHTML = carrinho.map(item => `
        <div class="item-carrinho">
            <div class="item-carrinho-info">
                <h4>${item.nome}</h4>
                <span>R$ ${(Number(item.preco) * item.qtd).toFixed(2).replace('.', ',')}</span>
            </div>
            <div class="controles-qtd">
                <button class="btn-qtd" onclick="alterarQuantidade(${item.id}, -1)">-</button>
                <span>${item.qtd}</span>
                <button class="btn-qtd" onclick="alterarQuantidade(${item.id}, 1)">+</button>
            </div>
        </div>
    `).join('');

    const subtotal = carrinho.reduce((acc, item) => acc + (Number(item.preco) * item.qtd), 0);
    const total = subtotal + TAXA_ENTREGA;

    document.getElementById('valorSubtotal').textContent = `R$ ${subtotal.toFixed(2).replace('.', ',')}`;
    document.getElementById('valorTotal').textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
}

// Cadastro de Cliente (caso exista na página)
const formCadastro = document.getElementById('formCadastroCliente');
if (formCadastro) {
    formCadastro.addEventListener('submit', async (e) => {
        e.preventDefault();

        const nome = document.getElementById('cadNome').value;
        const email = document.getElementById('cadEmail').value;
        const whatsapp = document.getElementById('cadWhatsapp').value;
        const bairro = document.getElementById('cadBairro').value;
        const endereco_entrega = document.getElementById('cadEndereco').value;
        const complemento = document.getElementById('cadComplemento').value;

        try {
            await fetch('/api/clientes', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ nome, email, whatsapp, endereco_entrega, bairro, complemento })
            });
        } catch (erro) {}

        // Preenche os campos divididos no carrinho se existirem
        if (document.getElementById('clienteNome')) document.getElementById('clienteNome').value = nome;
        if (document.getElementById('clienteWhatsapp')) document.getElementById('clienteWhatsapp').value = whatsapp;
        if (document.getElementById('clienteRua')) document.getElementById('clienteRua').value = endereco_entrega;
        if (document.getElementById('clienteBairro')) document.getElementById('clienteBairro').value = bairro;

        alert('Cadastro realizado! Dados preenchidos no carrinho.');
        e.target.reset();
    });
}

// Finalizar Pedido: Abre WhatsApp e grava no MySQL
const formPedido = document.getElementById('formPedido');
if (formPedido) {
    formPedido.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        if (carrinho.length === 0) {
            alert('Adicione pelo menos um item ao pedido!');
            return;
        }

        const cliente_nome = document.getElementById('clienteNome').value;
        const cliente_whatsapp = document.getElementById('clienteWhatsapp').value;
        const rua = document.getElementById('clienteRua').value;
        const numero = document.getElementById('clienteNumero').value;
        const bairro = document.getElementById('clienteBairro').value;
        const forma_pagamento = document.getElementById('formaPagamento').value;

        // Junta o endereço dividido em uma string limpa
        const endereco = `${rua}, Nº ${numero} - Bairro: ${bairro}`;

        const subtotal = carrinho.reduce((acc, item) => acc + (Number(item.preco) * item.qtd), 0);
        const valor_total = subtotal + TAXA_ENTREGA;
        const itens_resumo = carrinho.map(i => `${i.qtd}x ${i.nome}`).join(', ');

        const textoWhats = `Olá *Vini Lanches*! Gostaria de fazer um pedido:\n\n` +
            `*Cliente:* ${cliente_nome}\n` +
            `*Itens:* ${itens_resumo}\n` +
            `*Endereço:* ${endereco}\n` +
            `*Pagamento:* ${forma_pagamento}\n` +
            `*Total (com entrega):* R$ ${valor_total.toFixed(2).replace('.', ',')}`;

                // Monta o link sem risco de corte
        const urlWhats = ['https://api', 'whatsapp.com', 'send'].join('.')
            .replace('.send', '/send')
            + '?phone=5553991323945&text=' + encodeURIComponent(textoWhats);

        // Abre a janela antes da chamada ao banco
        const janelaWhats = window.open(urlWhats, '_blank');

        try {
            await fetch('/api/pedidos', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ cliente_nome, cliente_whatsapp, endereco, forma_pagamento, itens_resumo, valor_total })
            });
        } catch (erro) {}

        if (!janelaWhats) {
            window.location.href = urlWhats;
        }

        carrinho = [];
        atualizarCarrinho();
        e.target.reset();
        fecharCarrinho();
    });
}

carregarCardapio();
