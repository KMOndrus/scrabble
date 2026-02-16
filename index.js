import { createInterface } from 'readline';
import {validWordsByScore} from "./src/methods.js";

const rl = createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('What scrabble letters do you have?', async (answer) => {
    console.log(await validWordsByScore(answer));

    rl.close();
});