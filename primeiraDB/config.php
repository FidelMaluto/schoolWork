<?php
  
    $dbHost = 'Localhost';
    $dbUsername = 'root';
    $dbPassword = 'Angola@123';
    $dbName = 'login-test';

    $conexao = new mysqli($dbHost, $dbUsername, $dbPassword, $dbName);

    if($conexao->connect_errno){
        echo "Erro"
    }else{
        echo "Conexão efetuada com sucesso!";
    }
?>