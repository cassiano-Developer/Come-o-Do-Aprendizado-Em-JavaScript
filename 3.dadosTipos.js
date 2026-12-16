/*
Array: Uma coleção de elementos, que podem ser de qualquer tipo, 
incluindo outros arrays. 
Arrays são delimitados por colchetes [] e os 
elementos são separados por vírgulas. Exemplo:
*/

const frutas = ["maçã", "banana", "laranja"]; // Variável do tipo array, posso guardar múltiplos valores de diferentes tipos
console.log(frutas[0]); // Saída: maçã

const usuario = [
{
    name: "Cassiano",
    age: 34,
    email: "cassiano1201@gmail.com"
},
{
    name: "Maria",
    age: 28,
    email: "maria@example.com"
},
{
    name: "João",
    age: 30,
    email: "joao@example.com"
},
] // Variável do tipo array, posso guardar múltiplos valores de diferentes tipos, incluindo objetos

console.log(usuario[1].name); // Saída: Maria

/*
controlador de fluxo if/else: Permite executar diferentes blocos de código com base em condições.
O if verifica uma condição e, se for verdadeira, executa o bloco de código associado. 
O else é usado para definir um bloco de código que será executado caso a condição do if seja falsa. 


Operadores de comparação: São usados para comparar valores e retornar um resultado booleano (true ou false).
Alguns operadores de comparação comuns incluem:
- Igual a (==): Verifica se dois valores são iguais. 
- Diferente de (!=): Verifica se dois valores são diferentes.
- Maior que (>): Verifica se um valor é maior que outro.
- Menor que (<): Verifica se um valor é menor que outro.
- Maior ou igual a (>=): Verifica se um valor é maior ou igual a outro.
- Menor ou igual a (<=): Verifica se um valor é menor ou igual a outro. 

*/

const notaDoAluno = 85;  // Variável do tipo number, posso guardar números inteiros ou decimais
const mediaDeAprovacao = 70; // Variável do tipo number, posso guardar números inteiros ou decimais

if (notaDoAluno >= mediaDeAprovacao) { // Verifica se a nota do aluno é maior ou igual à média de aprovação
    console.log("Parabéns! Você foi aprovado."); // Executa este bloco se a condição for verdadeira
} else {
    console.log("Infelizmente, você não foi aprovado."); // Executa este bloco se a condição for falsa
}

console.log("Fim da verificação de aprovação."); // Mensagem final, independente da condição    

/*
O que são funções em JavaScript?

Funções são blocos de código reutilizáveis que podem ser chamados para executar uma tarefa específica. 
Elas podem receber parâmetros, realizar operações e retornar valores. 
As funções ajudam a organizar o código, tornando-o mais legível e modular.     

*/

const variavel = "abacatinho"; // Variável do tipo string, posso guardar textos

console.log(variavel);  // Saída: 10, retorna o tamanho da string armazenada na variável

function nomeNaTela() { // Função sem parâmetros, não retorna nenhum valor
    console.log("Olá, meu nome é Cassiano!"); // Executa este bloco de código quando a função é chamada
}

nomeNaTela(); // Chamada da função nomeNaTela, executa o bloco de código dentro da função   
