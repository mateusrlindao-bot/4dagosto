let nome;
let numero1;
let numero2;
let resultado;
let soma;
let sub;
let mult;
let div;

function calculadora() {

nome = prompt ("Qual é o seu Nome?")
alert("Olá, " + nome + "! Seja bem vindo a o qg dos maloka");
numero1 = 2026;
numero2 = Number (prompt ("Digite a sua data de nascimento "));
resultado = numero1 - numero2;
alert ("O resultado da idade é: " + resultado);
soma = numero1 + numero2;
sub = numero1 - numero2;
mult = numero1 * numero2;
div = numero1 / numero2;
alert (" o resultado é: \nSOMA: " + soma + " \nSUBTRAÇÃO: " + sub + " \nMULTIPLICAÇÃO: " + mult + " \nDIVISÃO: " + div)


}



