//Crie uma classe "Carro" que tenha: Nome (marca ou modelo) e uma mensagem tipo "na estrada" que apareça no console.

//Exemplo
class Carro {
  constructor(nome) {
    this.nome = nome;
  }

  dirigir() {
    console.log(`${this.nome} tá na pista!!! 🚗💨`);
  }
}

const meuCarro = new Carro("Fusca");
meuCarro.dirigir(); 

//caso queira deixar mais complexo, basta adicionar outros métodos como "buzinando" ou "parado"