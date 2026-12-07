import { monoGen } from './mono';
import { optimGen } from './optim';
import { concGen } from './conc';
import { paramGen } from './param';
import { absextGen } from './absext';
import type { Generator } from './types';

export const GENERATORS: Generator[] = [monoGen, optimGen, concGen, paramGen, absextGen];
export const genById = (id: string) => GENERATORS.find((g) => g.id === id);
