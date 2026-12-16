/*
O que são strings em JavaScript?

Strings são sequências de caracteres do tipo dados, usados 
para representar texto em JavaScript. 
Elas podem conter letras, números, símbolos e espaços. 
As strings são delimitadas por 
aspas simples (' '), aspas duplas (" ") ou crases (` `) para template literals. 
*/

const saudacao = "Olá, mundo!"; // String delimitada por aspas duplas
const nome = 'João'; // String delimitada por aspas simples
const mensagem = `Bem-vindo, ${nome}!`; // String delimitada por crases (template literal)  
const possoUsarAspasDuplasDentroDeAspasSimples = 'Ele disse: "Olá!"'; // Aspas duplas dentro de aspas simples
const possoUsarAspasSimplesDentroDeAspasDuplas = "Ela respondeu: 'Oi!'"; // Aspas simples dentro de aspas duplas
const comHaCrasePossoPularLinha = `Esta é uma string
que pode pular linha.`; // Template literal permite pular linha

console.log(saudacao, nome, mensagem); // Saída: Olá, mundo! João Bem-vindo, João!