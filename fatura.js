
<!DOCTYPE html>
<html lang="pt">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Emissão de Fatura</title>
    <style>
        body { font-family: Arial, sans-serif; padding: 20px; }
        .container { max-width: 600px; margin: auto; }
        table { width: 100%; border-collapse: collapse; margin-top: 10px; }
        th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
        th { background-color: #f4f4f4; }
        .total { font-size: 18px; font-weight: bold; }
    </style>
</head>
<body>

    <div class="container">
        <h2>Emissão de Fatura</h2>
        <form id="faturaForm">
            <label>Nome do Cliente:</label>
            <input type="text" id="cliente" required><br><br>

            <label>CPF:</label>
            <input type="text" id="cpf" required><br><br>

            <h3>Produtos</h3>
            <table id="produtosTable">
                <thead>
                    <tr>
                        <th>Produto</th>
                        <th>Qtd</th>
                        <th>Preço</th>
                        <th>Total</th>
                        <th>Ação</th>
                    </tr>
                </thead>
                <tbody></tbody>
            </table>
            <button type="button" onclick="adicionarProduto()">Adicionar Produto</button>

            <h3 class="total">Total: R$ <span id="total">0.00</span></h3>

            <button type="submit">Emitir Fatura</button>
        </form>
    </div>

    <script>
        let produtos = [];

        function adicionarProduto() {
            let produto = prompt("Nome do produto:");
            let quantidade = parseInt(prompt("Quantidade:"));
            let preco = parseFloat(prompt("Preço unitário:"));

            if (produto && quantidade > 0 && preco > 0) {
                let total = quantidade * preco;
                produtos.push({ produto, quantidade, preco, total });

                atualizarTabela();
            } else {
                alert("Dados inválidos!");
            }
        }

        function atualizarTabela() {
            let tbody = document.querySelector("#produtosTable tbody");
            tbody.innerHTML = "";
            let totalGeral = 0;

            produtos.forEach((p, index) => {
                totalGeral += p.total;
                tbody.innerHTML += `
                    <tr>
                        <td>${p.produto}</td>
                        <td>${p.quantidade}</td>
                        <td>R$ ${p.preco.toFixed(2)}</td>
                        <td>R$ ${p.total.toFixed(2)}</td>
                        <td><button onclick="removerProduto(${index})">X</button></td>
                    </tr>
                `;
            });

            document.getElementById("total").innerText = totalGeral.toFixed(2);
        }

        function removerProduto(index) {
            produtos.splice(index, 1);
            atualizarTabela();
        }

        document.getElementById("faturaForm").addEventListener("submit", function(e) {
            e.preventDefault();

            let cliente = document.getElementById("cliente").value;
            let cpf = document.getElementById("cpf").value;
            let total = document.getElementById("total").innerText;

            fetch("salvar_fatura.php", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ cliente, cpf, total, produtos })
            })
            .then(response => response.text())
            .then(data => {
                alert("Fatura emitida com sucesso!");
                window.location.reload();
            })
            .catch(error => console.error("Erro:", error));
        });
    </script>

</body>
</html>
