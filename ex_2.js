const leia = require('readline-sync');

let nota1, nota2, nota3, nota4;
let mediaFinal;

console.log('--- CÁLCULO DA MÉDIA FINAL ---');

console.log('Digite a nota 1: ');
nota1 = parseFloat(leia.question());

console.log('Digite a nota 2: ');
nota2 = parseFloat(leia.question());

console.log('Digite a nota 3: ');
nota3 = parseFloat(leia.question());

console.log('Digite a nota 4: ');
nota4 = parseFloat(leia.question());

mediaFinal = (nota1 + nota2 + nota3 + nota4) / 4;

console.log ('\n--- RESULTADO ---');
console.log (`Média final: ${mediaFinal.toFixed(1)}`);
