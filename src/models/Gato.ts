import { Animal } from './Animal';
import { Cliente } from './Cliente';

export class Gato extends Animal {
  raca: string;
  pelagem: string;

  constructor(nome: string, idade: number, peso: number, tutor: Cliente, raca: string, pelagem: string) {
    super(nome, idade, peso, tutor);
    this.raca = raca;
    this.pelagem = pelagem;
  }

  recomendarTosa(): string {
    return 'Tosa recomendada para gato';
  }
}