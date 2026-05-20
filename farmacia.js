document.addEventListener("DOMContentLoaded", function () {
    function showSection(sectionId) {
        document.querySelectorAll(".nav").forEach(section => {
            section.style.display = "none";
        });
        document.getElementById(sectionId).style.display = "block";
    }

    // Adicionando eventos aos botões do menu
    document.getElementById("medicamento").addEventListener("click", () => showSection("medicamento1"));
    document.getElementById("fornecedor").addEventListener("click", () => showSection("fornecedor1"));
    document.getElementById("venda").addEventListener("click", () => showSection("venda1"));
    document.getElementById("Ivendido").addEventListener("click", () => showSection("Ivendido1"));
    document.getElementById("cliente").addEventListener("click", () => showSection("cliente1"));
    document.getElementById("usuario").addEventListener("click", () => showSection("usuario1"));
    document.getElementById("compra").addEventListener("click", () => showSection("compra1"));
    document.getElementById("Icomprado").addEventListener("click", () => showSection("Icomprado1"));
    
    // Adicionar Medicamento
    document.getElementById("add-button").addEventListener("click", function () {
        let name = document.getElementById("item-name").value;
        let quantity = document.getElementById("item-quantity").value;
        let price = document.getElementById("item-price").value;
        
        if (!name || !quantity || !price) {
            alert("Preencha todos os campos!");
            return;
        }
        
        let total = (parseFloat(price) * parseInt(quantity)).toFixed(2);
        let table = document.querySelector("#invoice-table tbody");
        let row = document.createElement("tr");
        row.innerHTML = `
            <td>${name}</td>
            <td>${quantity}</td>
            <td>Kz$ ${parseFloat(price).toFixed(2)}</td>
            <td>Kz$ ${total}</td>
            <td><button onclick="removeRow(this)">Remover</button></td>
        `;
        table.appendChild(row);
        
        updateTotal();
    });

    // Atualizar Total Geral
    function updateTotal() {
        let total = 0;
        document.querySelectorAll("#invoice-table tbody tr").forEach(row => {
            let price = parseFloat(row.cells[3].innerText.replace("Kz$ ", ""));
            total += price;
        });
        document.getElementById("grand-total").innerText = total.toFixed(2);
    }
    
    // Remover linha da tabela
    window.removeRow = function (button) {
        button.closest("tr").remove();
        updateTotal();
    };

    // Alternar menu lateral
    window.Bars = function () {
        let menu = document.getElementById("modulos");
        menu.style.display = menu.style.display === "block" ? "none" : "block";
    };
    
    // Assistente de dúvidas
    window.assistir = function () {
        let assist = document.getElementById("assistir");
        assist.style.display = assist.style.display === "block" ? "none" : "block";
    };

    // Gerar Fatura
    window.gerarF = function () {
        let fatura = document.getElementById("gerarfatura");
        fatura.style.display = "block";
        document.getElementById("recibo_valor").innerText = document.getElementById("grand-total").innerText;
    };
});

function Bars(){
    document.getElementById('modulos').style.display="block";
    document.getElementById('dados').style.display="none";
    document.getElementById('gerarfatura').style.display="none";
    document.getElementById('invoice-table').style.display="none";
    document.getElementById('total').style.display="none";
  }