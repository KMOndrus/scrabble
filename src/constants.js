export const validWordUrl = "https://fly.wordfinderapi.com/api";

export const generateLetterScoring = () => {
    const letterScoring = new Map();

    letterScoring.set('A', 1);
    letterScoring.set('B', 3);
    letterScoring.set('C', 3);
    letterScoring.set('D', 2);
    letterScoring.set('E', 1);
    letterScoring.set('F', 4);
    letterScoring.set('G', 2);
    letterScoring.set('H', 4);
    letterScoring.set('I', 1);
    letterScoring.set('J', 8);
    letterScoring.set('K', 5);
    letterScoring.set('L', 1);
    letterScoring.set('M', 3);
    letterScoring.set('N', 1);
    letterScoring.set('O', 1);
    letterScoring.set('P', 3);
    letterScoring.set('Q', 10);
    letterScoring.set('R', 1);
    letterScoring.set('S', 1);
    letterScoring.set('T', 1);
    letterScoring.set('U', 1);
    letterScoring.set('V', 4);
    letterScoring.set('W', 4);
    letterScoring.set('X', 8);
    letterScoring.set('Y', 4);
    letterScoring.set('Z', 10);

    return letterScoring;
}