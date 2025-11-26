# Desafio Carro

## 📌 Objetivo

O objetivo deste desafio é criar uma classe `Carro` com as seguintes características:

- Um atributo `nome` (que pode ser a marca ou o modelo do carro).
- Um método `dirigir()`, que imprime no console uma mensagem indicando que o carro está na estrada.

## 🛠️ Exemplo de Implementação

Aqui está um exemplo de como a classe `Carro` pode ser implementada em JavaScript:

```javascript
class Carro {
  constructor(nome) {
    this.nome = nome;
  }

  dirigir() {
    console.log(`${this.nome} tá na pista!!! 🚗💨`);
  }
}

const meuCarro = new Carro('Fusca');
meuCarro.dirigir();
