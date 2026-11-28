# 🍔 Vini Lanches - Cardápio Digital & Delivery (Full Stack)

Aplicação web Full Stack desenvolvida para lancheria, unindo cardápio digital interativo, carrinho de compras dinâmico, cadastro de clientes, persistência em banco de dados MySQL e integração direta com o WhatsApp.

🔗 **Acesse a versão frontend online:** https://mavibento.github.io/vini-lanches/


## ✨ Funcionalidades

* **Cardápio Dinâmico & Filtros:** Exibição dos lanches, combos, porções e bebidas com filtragem instantânea por categoria e fallback automático para visualização estática online.
* **Carrinho Interativo:** Adição e remoção de itens, controle de quantidades em tempo real e cálculo automático de subtotal + taxa de entrega fixa.
* **Cadastro de Clientes:** Formulário para salvar dados e endereço completo de entrega no banco de dados com preenchimento automático no carrinho.
* **Checkout Integrado (MySQL + WhatsApp):** Ao confirmar o pedido, o sistema grava a venda na tabela `pedidos` e abre o WhatsApp com o resumo formatado pronto para envio.

## 🛠️ Tecnologias Utilizadas

* **Frontend:** HTML5, CSS3 (Dark Mode moderno e responsivo) e JavaScript
* **Backend:** Node.js e Express (API REST)
* **Banco de Dados:** MySQL (`banco.sql` incluso com tabelas `produtos`, `pedidos` e `clientes`)

## 🚀 Como executar localmente

1. Abra o **MySQL Workbench** e execute o script `banco.sql` para criar o banco `vini_lanches_db` e popular o cardápio inicial.
2. Abra o arquivo `server.js` e informe a sua senha local do MySQL na configuração de conexão.
3. No terminal integrado, instale as dependências e inicie o servidor:
   ```bash
   npm install
   node server.js
   ```
4. Acesse no navegador: `http://localhost:3002`
