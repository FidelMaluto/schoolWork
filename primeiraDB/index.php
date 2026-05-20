<?php
   
    //if(isset($_POST['submit'])){
      //  print_r($_POST['email']);
       // print_r('<br>');
       // print_r($_POST['senha']);
   // }
   
    include_once('config.php');

    $email = $_POST['email'];
    $senha = $_POST['senha'];

    $enviar = mysqli_query($conexao, "INSERT INTO utilizadores(email, senha) VALUES ('$email', '$senha')");

?> 
 