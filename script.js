// Solicita ao usuário dois números
let num1 = parseFloat(prompt("Digite o primeiro número:"));
let num2 = parseFloat(prompt("Digite o segundo número:"));

// Exibe os números inseridos
console.log("Número 1:", num1);
console.log("Número 2:", num2);

// Operações aritméticas básicas
let soma = num1 + num2;
let subtracao = num1 - num2;
let multiplicacao = num1 * num2;
let divisao = num1 / num2;
let resto = num1 % num2;

console.log("Soma:", soma);
console.log("Subtração:", subtracao);
console.log("Multiplicação:", multiplicacao);
console.log("Divisão:", divisao);
console.log("Resto da divisão:", resto);

// Uso de operadores de atribuição
let resultado = 0;

resultado += soma;           // resultado = resultado + soma
console.log("Resultado após soma (+=):", resultado);

resultado -= subtracao;      // resultado = resultado - subtração
console.log("Resultado após subtração (-=):", resultado);

resultado *= multiplicacao;  // resultado = resultado * multiplicação
console.log("Resultado após multiplicação (*=):", resultado);

if (divisao !== 0) {
    resultado /= divisao;    // resultado = resultado / divisão
    console.log("Resultado após divisão (/=):", resultado);
}

resultado %= resto;          // resultado = resultado % resto
console.log("Resultado após resto (%=):", resultado);
