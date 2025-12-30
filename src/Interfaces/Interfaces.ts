import { Interface } from "readline";

export interface Person {
  id: string;
  nume: string;
  prenume: string;
  cnp: string;
  sex: string;
  cetatenie: string;
  locNastere: string;
  judetNastere: string;
  dataNasterii: string;
  serieCI: string;
  numarCI: string;
  dataEmiterii: string;
  dataExpirareCI: string;
  emisDe: string;
  adresa: string;
  pozaCI?: string;
}


export default Interface