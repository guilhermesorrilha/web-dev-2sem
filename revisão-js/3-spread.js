const array = [1, 2, 3, [5, 78]];

const array2 = [...array]; 
array2[0] = 1390;

console.log(array2);
console.log(array);

const object = {
    chave1: 'valor1',
    chave2: 'valor2',
    chave3: {
        novaChave: 5
    }
};

const object2 = {...object};