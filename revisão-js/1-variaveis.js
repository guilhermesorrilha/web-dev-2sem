// Tipos de variáveis

// Tipos primitivos
const texto = 'Olá, mundo!';

// Tipos de referência
// Guardam o endereço e não os valores como os tipos primitivos
const array = [1, 2, 3, [5, 78]];
const array2 = array;
array2[0] = 637; // Não está copiando o valor e sim o endereço, ou seja o índice no array inicial também muda

const object = {
    chave1: 'valor1',
    chave2: 'valor2',
    chave3: {
        novaChave: 5
    }
};

console.log(object.chave1);
console.log(object['chave1']);
