export class Cliente {
  nome: string;
  idade: number;
  endereco: string;
  CPF: string;

  constructor(nome: string, idade: number, endereco: string, CPF: string) {
    this.nome = nome;
    this.idade = idade;
    this.endereco = endereco;
    this.CPF = CPF;
  }

  setEndereco(novoEndereco: string): void {
    this.endereco = novoEndereco;
  }
}