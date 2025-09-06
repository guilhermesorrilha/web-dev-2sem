// == Comparação não estrita -> compara valores
// === Comparação estrita -> compara valores e tipos

if (5 === '5') {
    console.log('Sim,´é igual!');
} else if (5 == '5') {
    console.log('Sim, ele é igual sem comparar os tipos!')
} else {
    console.log('Não, é diferente!');
}

// Operador ternário

5 === '5' ? console.log('Sim,´é igual!') : console.log('Não, é diferente!');