// Importa o módulo mysql2
const mysql = require('mysql2');

// Cria a conexão com o banco de dados
const connection = mysql.createConnection({
  host: 'localhost',      // ou o endereço do seu servidor MySQL
  user: 'seu_usuario',    // substitua pelo seu usuário do MySQL
  password: 'Angola@123',  // substitua pela sua senha
  database: 'nome_do_banco' 
});

// Tenta estabelecer a conexão
connection.connect((err) => {
  if (err) {
    console.error('Erro ao conectar: ' + err.stack);
    return;
  }
  console.log('Conectado com sucesso! ID da thread: ' + connection.threadId);
});

// Exemplo de consulta simples
connection.query('SELECT 1 + 1 AS resultado', (error, results, fields) => {
  if (error) throw error;
  console.log('Resultado da consulta: ', results[0].resultado);
});

// Fecha a conexão
connection.end((err) => {
  if (err) {
    return console.log('Erro ao fechar a conexão: ' + err.message);
  }
  console.log('Conexão fechada.');
});
