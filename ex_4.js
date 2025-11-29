const leia = require('readline-sync')

let m1, n2, n3, n4

console.log('Digite o primeiro numero: ');
n1 = leia.questionInt()

console.log('Digite o segundo numero: ');
n2 = leia.questionInt()

console.log('Digite o terceiro numero: ');
n3 = leia.questionInt()

console.log('Digite o quarto numero: ');
n4 = leia.questionInt()

let resultado = (n1*n2) - (n3*n4);
console.log('O resultado da diferença entre (n1 * n2) - (n3 * n4) é: ' + resultado);
