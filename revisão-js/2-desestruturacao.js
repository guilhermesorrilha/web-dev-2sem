const object = {
    chave1: 'valor1',
    chave2: 'valor2',
    chave3: {
        novaChave: 5
    }
};

const {chave1} = object; // Transformo a chave1 em uma variável que contém o seu valor
console.log(chave1);
const {chave2, chave3} = object;

const array = [1, 2, 3, [5, 78]];

const [valor1, valor2, valor3, valor4] = array;
console.log(valor1);