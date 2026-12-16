/*
 Variáveis em JavaScript
 
 1. Oque são variáveis?

 Variáveis são espaços na memória do computador 
 que armazenam dados temporariamente durante 
 a execução de um programa. 
 Elas permitem que os desenvolvedores armazenem, 
 manipulem e acessem informações de forma eficiente.

2. Tipos de variáveis em JavaScript

Com JavaScript, existem três tipos principais de variáveis: 

var Descontinuado: A palavra-chave var é usada para declarar variáveis com escopo de função ou global.
let: A palavra-chave let é usada para declarar variáveis com escopo de bloco, permitindo maior controle sobre a visibilidade das variáveis.
const: A palavra-chave const é usada para declarar variáveis constantes, ou seja, variáveis que não podem ser reassinadas.

*/

let nome = "João"; // Variável do tipo string
let idade = 25; // Variável do tipo number
const pi = 3.14; // Variável do tipo constante 
const preco = 19.99; // Variável do tipo number constante 
var isActive = true; // Variável do tipo boolean    
const frutas = ["maçã", "banana", "laranja"]; // Variável do tipo array
var pessoa = { nome: "Maria", idade: 30 }; // Variável do tipo objeto
const saudacao = function() { // Variável do tipo função
    return "Olá!";
}
console.log(nome); // Saída: João
console.log(idade); // Saída: 25
console.log(pi); // Saída: 3.14
console.log(preco); // Saída: 19.99
console.log(frutas); // Saída: ["maçã", "banana", "laranja"]
console.log(pessoa); // Saída: { nome: "Maria", idade: 30 }
console.log(saudacao()); // Saída: Olá! 

/*
String: Representa uma sequência de caracteres, como texto. Exemplo: "Olá, mundo!"

Number: Representa valores numéricos, incluindo inteiros e decimais. Exemplo: 42, 3.14      

Boolean: Representa valores lógicos, podendo ser verdadeiro (true) ou falso (false). Exemplo: true, false

Array: Representa uma coleção de elementos, que podem ser de diferentes tipos. Exemplo: [1, 2, 3], ["maçã", "banana", "laranja"]    

Object: Representa uma coleção de pares chave-valor, permitindo armazenar dados estruturados. Exemplo: { nome: "João", idade: 25 }
*/


const idadeDoUsuario1 = 30; // Variável do tipo number e declarei usando nome e numero do usuário 1
const idadeDoUsuario2 = 25;
if (idadeDoUsuario1 > idadeDoUsuario2) {
    console.log("O usuário 1 é mais velho que o usuário 2.");
} else if (idadeDoUsuario1 < idadeDoUsuario2) {
    console.log("O usuário 2 é mais velho que o usuário 1.");
} else {
    console.log("Os usuários têm a mesma idade.");
}

let numeroDeAlunos = 50;

if (numeroDeAlunos > 30) {
    console.log("A turma está cheia.");
}
else {
    console.log("Ainda há vagas na turma.");
}  