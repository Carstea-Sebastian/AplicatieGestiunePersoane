import { Interface } from "readline";

export interface Person {
  id: string;
  nume: string;
  prenume: string;
  cnp: string;
  serieCI: string;
  numarCI: string;
  adresa: string;
  dataNasterii: string;
  pozaCI?: string;
}

export default Interface