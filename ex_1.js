const leia = require('readline-sync');

let salario;
let abono;
let novoSalario;

console.log('--- CÁLCULO DE NOVO SALÁRIO ---');

console.log('Digite o salário: ');
salario = leia.questionInt();

console.log('Digite o Abono: ');
abono = leia.questionInt();

novoSalario = salario + abono

console.log('\n--- RESULTADO ---');
console.log(`O novo salário com abono é: R$ ${novoSalario.toFixed(2)}`);