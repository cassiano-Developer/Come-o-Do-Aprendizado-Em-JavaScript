/*
Template literals são strings delimitadas por crases (``) 
e permitem interpolação de variáveis e expressões, 
além de suportarem múltiplas linhas sem a necessidade de caracteres especiais.

const myAge = '30'; // template literal e template string

const myString = `Minha idade é ${myAge} anos.`; // Interpolação de variável usando template literal

console.log(myString); // Saída: Minha idade é 30 anos.
*/

/* 
Tipos de Dados 

1. strings 
2. numbers Não usamos aspas para declarar números, apenas declaramos o número e ponto para separar a parte inteira da decimal
3. boolean
4. arrays
5. objects
6. functions
7. undefined e null

*/

/*
const numero = 42; // Variável do tipo number, posso guardar números inteiros ou decimais
const pi = 3.14; // Variável do tipo number, posso guardar números decimais não usamos virgula, usamos ponto para separar a parte inteira da decimal

const isActive = true; // Variável do tipo boolean, posso guardar valores lógicos, verdadeiro (true) ou falso (false)   
 
const emailUsuario = "usuario@example.com"; // Variável do tipo string, posso guardar textos

if (emailUsuario.includes("@")) { // Verifica se o email contém o caractere "@"
    console.log("O email é válido.");
} else {
    console.log("O email é inválido.");
}
*/

const name = "Cassiano"; // Variável do tipo string, posso guardar textos
const age = 34; // Variável do tipo number, posso guardar números inteiros ou decimais
const address = "Rua das Flores, 123"; // Variável do tipo string, posso guardar textos
const email = "cassiano1201@gmail.com"; // Variável do tipo string, posso guardar textos
const phone = "123456789"; // Variável do tipo string, posso guardar textos 

// Objeto do tipo object, posso guardar múltiplos valores de diferentes tipos
const cassiano = {
    name: "Cassiano",
    age: 34,
    address: { 
        street: "Rua das Flores",
        number: 123,
        complement: "Apto 101",
        city: "São Paulo",
        state: "SP",
        zipCode: "01234-567"
    },
    email: "cassiano1201@gmail.com",
    phone: "123456789"
};

console.log(cassiano.address.city); // Saída: São Paulo