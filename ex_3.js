const leia = require('readline-sync');

let salarioBruto;
let adicionalNoturno;
let horasExtras;
let descontos;
let salarioLiquido;

console.log('--- CÁLCULO DE SALÁRIO LÍQUIDO ---');

console.log('Digite o salário bruto: ');
salarioBruto = parseFloat(leia.question());

console.log('Digite o adicional noturno: ');
adicionalNoturno = parseFloat(leia.question());

console.log('Digite as horas extras (em unidades) : ');
horasExtras = parseFloat(leia.question());

console.log('Digite o valor total dos descontos: ');
descontos = parseFloat(leia.question());

salarioLiquido = salarioBruto + adicionalNoturno + (horasExtras * 5) - descontos;

console.log('\n--- RESULTADO ---');
console.log(`Salário Bruto: R$ ${salarioBruto.toFixed(2)}`);
console.log(`Salário Líquido: R$ ${salarioLiquido.toFixed(2)}`);


