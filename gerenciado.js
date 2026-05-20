let grandTotal = 0;

    document.getElementById("add-button").addEventListener("click", addItem);

    function addItem() {
      const itemName = document.getElementById("item-name").value;
      const itemQuantity = parseInt(document.getElementById("item-quantity").value);
      const itemPrice = parseFloat(document.getElementById("item-price").value);

      if (!itemName || !itemQuantity || !itemPrice) {
        alert("Preencha todos os campos!");
        return;
      }

      const itemTotal = itemQuantity * itemPrice;
      grandTotal += itemTotal;

      const tableBody = document.querySelector("#invoice-table tbody");
      const row = document.createElement("tr");

      row.innerHTML = `
        <td>${itemName}</td>
        <td>${itemQuantity}</td>
        <td>R$ ${itemPrice.toFixed(2)}</td>
        <td>R$ ${itemTotal.toFixed(2)}</td>
        <td><button onclick="removeItem(this, ${itemTotal})">Remover</button></td>
      `;

      tableBody.appendChild(row);

      document.getElementById("grand-total").textContent = grandTotal.toFixed(2);

     
    }

    function removeItem(button, itemTotal) {
      const row = button.parentElement.parentElement;
      row.remove();
      grandTotal -= itemTotal;
      document.getElementById("grand-total").textContent = grandTotal.toFixed(2);
    };

    // GERAR FATURA
    function gerarF(){
        document.getElementById('dados').style.display="none";
        document.getElementById('gerarfatura').style.display="block";
        document.getElementById('invoice-table').style.display="none";
        document.getElementById('total').style.display="none";
        
        document.getElementById('recibo_produte').innerHTML=document.getElementById('item-name').value;
        document.getElementById('recibo_quantite').innerHTML=document.getElementById('item-quantity').value;
        document.getElementById('recibo_valor').innerHTML=document.getElementById('item-price').value + "Kz";
        document.getElementById('recibo_data').innerHTML=dataAtual();
        document.getElementById("grand-total").textContent=grandTotal.toFixed(2);

         // Limpar os campos
      document.getElementById("item-name").value = "";
      document.getElementById("item-quantity").value = "";
      document.getElementById("item-price").value = "";
    };
    function formatDate(date){
        const options={
          weekday:'long',
          year:'numeric',
          month:'numeric',
          hour:'numeric',
          minute:'numeric',
          second:'numeric',
          hour12:'true'
        };
        return date.toLocaleString('pt-PT', options);
    }
    //BUSCAR DATA ATUAL
    const currentDate = new Date();
    const formattedDate = formatDate(currentDate);
    //COLOCAR A DATA NO SPAN
    document.getElementById('recibo_data').innerText = formattedDate;

    //ASSISTENTE BÁSICO
    function assistir(){
      document.getElementById('assistir').style.display="block";
      document.getElementById('dados').style.display="none";
      document.getElementById('gerarfatura').style.display="none";
      document.getElementById('invoice-table').style.display="none";
      document.getElementById('total').style.display="none";
    }
    function responderQuest(){
      const pergunta = document.getElementById('perguntaInput').value.toLowerCase();
      let resposta = '';

      // PERGUNTAS E RESPOSTAS PREDEFINIDA
      const perguntasRespostas={
        "oi":"oi em que posso ajudar?",
        "oi":"oi em que posso ajudar?",
        "oi":"oi em que posso ajudar?",
        "oi":"oi em que posso ajudar?",
        "oi":"oi em que posso ajudar?",
        "oi":"oi em que posso ajudar?",
        "oi":"oi em que posso ajudar?",
        "oi":"oi em que posso ajudar?",
        "oi":"oi em que posso ajudar?",
        "oi":"oi em que posso ajudar?",
        "oi":"oi em que posso ajudar?",
        "oi":"oi em que posso ajudar?",
        "oi":"oi em que posso ajudar?",
        "oi":"oi em que posso ajudar?",
        "oi":"oi em que posso ajudar?"
      };

      document.getElementById('perguntaInput').value='';
      //VERIFICANDO SE A RESPOSTA EXISTE 
      if(perguntasRespostas[pergunta]){
        resposta = perguntasRespostas[pergunta];
      }else if(perguntasRespostas[pergunta]==""){
        resposta = "Por favor digite uma pergunta sobre o sistema"
      }else{
        resposta = "Desculpa! Não posso responder a essa pergunta"
      }
      //EXIBINDO AS RESPOTAS
      document.getElementById('respostaDiv').innerHTML = `<p>${resposta}</p>`
    }
    //APRESENTAR OS CAMPOS DO MODÚLOS
    function Bars(){
      document.getElementById('modulos').style.display="block";
      document.getElementById('dados').style.display="none";
      document.getElementById('gerarfatura').style.display="none";
      document.getElementById('invoice-table').style.display="none";
      document.getElementById('total').style.display="none";
    }
    
    //OUTROS CAMPOS

// Função para atualizar a tabela de medicamentos
function atualizarTabelaMedicamentos() {
  let medicamentos = JSON.parse(localStorage.getItem("medicamentos")) || [];
  let tabela = document.getElementById("tabelaMedicamentos");
  tabela.innerHTML = "";
  medicamentos.forEach((med, index) => {
      tabela.innerHTML += `<tr>
          <td>${med.id}</td>
          <td>${med.nome}</td>
          <td>${med.quantidade}</td>
          <td>${med.preco}</td>
          <td>
              <button onclick="editarMedicamento(${index})" class="btn">Editar</button>
              <button onclick="removerMedicamento(${index})" class="btn">Excluir</button>
          </td>
      </tr>`;
  });
}

// Adicionando medicamentos
function adicionarMedicamento() {
  let id = document.getElementById("id").value;
  let nome = document.getElementById("nome").value;
  let quantidade = document.getElementById("quantidade").value;
  let preco = document.getElementById("preco").value;

  if (id && nome && quantidade && preco) {
      let medicamentos = JSON.parse(localStorage.getItem("medicamentos")) || [];
      medicamentos.push({ id, nome, quantidade, preco: `${parseFloat(preco)} Kz` });
      localStorage.setItem("medicamentos", JSON.stringify(medicamentos));
      atualizarTabelaMedicamentos();

      // Limpar os campos
      document.getElementById("id").value = "";
      document.getElementById("nome").value = "";
      document.getElementById("quantidade").value = "";
      document.getElementById("preco").value = "";
  }
}

// Removendo medicamentos
function removerMedicamento(index) {
  let medicamentos = JSON.parse(localStorage.getItem("medicamentos"));
  medicamentos.splice(index, 1);
  localStorage.setItem("medicamentos", JSON.stringify(medicamentos));
  atualizarTabelaMedicamentos();
}

// Editando medicamentos
function editarMedicamento(index) {
  let medicamentos = JSON.parse(localStorage.getItem("medicamentos"));
  let novoId = prompt("Novo Id:", medicamentos[index].id);
  let novoNome = prompt("Novo Nome:", medicamentos[index].nome);
  let novaQuantidade = prompt("Nova Quantidade:", medicamentos[index].quantidade);
  let novoPreco = prompt("Novo Preço:", medicamentos[index].preco.replace(" Kz", ""));

  if (novoId && novoNome && novaQuantidade && novoPreco) {
      medicamentos[index] = { id: novoId, nome: novoNome, quantidade: novaQuantidade, preco: `${parseFloat(novoPreco)} Kz` };
      localStorage.setItem("medicamentos", JSON.stringify(medicamentos));
      atualizarTabelaMedicamentos();
  }
}

// ----------------- USUÁRIOS -----------------

// Atualizar tabela de usuários
function atualizarTabelaUsuarios() {
  let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
  let tabela = document.getElementById("tabelaUsuario");
  tabela.innerHTML = "";
  usuarios.forEach((user, index) => {
      tabela.innerHTML += `<tr>
          <td>${user.idUsuario}</td>
          <td>${user.FirstName}</td>
          <td>${user.LastName}</td>
          <td>${user.Numero}</td>
          <td>${user.Moradia}</td>
          <td>${user.Email}</td>
          <td>
              <button onclick="editarUsuario(${index})" class="btn">Editar</button>
              <button onclick="removerUsuario(${index})" class="btn">Excluir</button>
          </td>
      </tr>`;
  });
}

// Adicionar usuário
function adicionarUsuario() {
  let idUsuario = document.getElementById("idUsuario").value;
  let FirstName = document.getElementById("FirstName").value;
  let LastName = document.getElementById("LastName").value;
  let Numero = document.getElementById("Numero").value;
  let Moradia = document.getElementById("Moradia").value;
  let Email = document.getElementById("Email").value;

  if (idUsuario && FirstName && LastName && Numero && Moradia && Email) {
      let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
      usuarios.push({ idUsuario, FirstName, LastName, Numero, Moradia, Email });
      localStorage.setItem("usuarios", JSON.stringify(usuarios));
      atualizarTabelaUsuarios();

      // Limpar os campos
      document.getElementById("idUsuario").value = "";
      document.getElementById("FirstName").value = "";
      document.getElementById("LastName").value = "";
      document.getElementById("Numero").value = "";
      document.getElementById("Moradia").value = "";
      document.getElementById("Email").value = "";
  }
}

// Remover usuário
function removerUsuario(index) {
  let usuarios = JSON.parse(localStorage.getItem("usuarios"));
  usuarios.splice(index, 1);
  localStorage.setItem("usuarios", JSON.stringify(usuarios));
  atualizarTabelaUsuarios();
}

// Editar usuário
function editarUsuario(index) {
  let usuarios = JSON.parse(localStorage.getItem("usuarios"));
  let novoIdUsuario = prompt("Novo Id:", usuarios[index].idUsuario);
  let novoFirstName = prompt("Novo Nome:", usuarios[index].FirstName);
  let novoLastName = prompt("Novo Sobrenome:", usuarios[index].LastName);
  let novoNumero = prompt("Novo Número:", usuarios[index].Numero);
  let novaMoradia = prompt("Nova Moradia:", usuarios[index].Moradia);
  let novoEmail = prompt("Novo Email:", usuarios[index].Email);

  if (novoIdUsuario && novoFirstName && novoLastName && novoNumero && novaMoradia && novoEmail) {
      usuarios[index] = { idUsuario: novoIdUsuario, FirstName: novoFirstName, LastName: novoLastName, Numero: novoNumero, Moradia: novaMoradia, Email: novoEmail };
      localStorage.setItem("usuarios", JSON.stringify(usuarios));
      atualizarTabelaUsuarios();
  }
}

// ----------------- GERAR FATURA -----------------

function gerarF() {
  document.getElementById('dados').style.display = "none";
  document.getElementById('gerarfatura').style.display = "block";

  document.getElementById('recibo_eminente').innerHTML = document.getElementById('eminente').value;
  document.getElementById('recibo_comprador').innerHTML = document.getElementById('comprador').value;
  document.getElementById('recibo_produte').innerHTML = document.getElementById('produte').value;
  document.getElementById('recibo_quantite').innerHTML = document.getElementById('quantite').value;
  document.getElementById('recibo_valor').innerHTML = document.getElementById('valor').value + " Kz";
}
