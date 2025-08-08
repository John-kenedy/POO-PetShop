import { Animal } from './Animal';
import { Cliente } from './Cliente';

export class Peixe extends Animal {
  tipoAgua: string;
  tamanhoAquario: number;

  constructor(nome: string, idade: number, peso: number, tutor: Cliente, tipoAgua: string, tamanhoAquario: number) {
    super(nome, idade, peso, tutor);
    this.tipoAgua = tipoAgua;
    this.tamanhoAquario = tamanhoAquario;
  }

  recomendarLimpezaAquario(): string {
    return 'Limpeza recomendada para aquário de peixe';
  }

  setTamanhoAquario(tamanho: number): void {
    this.tamanhoAquario = tamanho;
  }
}