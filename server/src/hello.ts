import { askIa } from "./ai.ts";

const ask = await askIa(`what is the best menu today?`);

console.log(ask);
