import { PokeResult } from "./poke-result.model";

export interface PokeList {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokeResult[];
}