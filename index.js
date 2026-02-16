const validWordUrl = "https://fly.wordfinderapi.com/api";
const generateLetterScoring = () => {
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


const scoreWord = (str) => {
    const letterScoring = generateLetterScoring();
    let totalScore = 0;

    const upperCaseStr = str.toUpperCase();

    for (let i = 0; i < upperCaseStr.length; i++) {
        const curChar = upperCaseStr[i];
        const curLetterScore = letterScoring.get(curChar);

        totalScore = totalScore + curLetterScore;
    }

    return totalScore;
}

// console.log(scoreWord("cabbage"));

const getValidWords = async (str) => {
    const queryParameters = `/search?letters=${str}&word_sorting=points&group_by_length=true&page_size=30&dictionary=otcwl`
    const fullUrl = validWordUrl + queryParameters;
    try {
        const response = await fetch(fullUrl);
        const data = await response.json();
        const validWords = [];

        for (let i = 0; i < data.word_pages.length; ++i) {
            const currentWordList = data.word_pages[i].word_list;

            for (let j = 0; j < currentWordList.length; ++j) {
                const currentWord = currentWordList[j].word;
                const currentPoints = currentWordList[j].points
                validWords.push({
                    word: currentWord,
                    score: currentPoints
                });
            }
        }

        return validWords;
    } catch (error) {
        console.log(error);
    }
}

const getFiveValidResults = async (str) => {
    const allValidWords = await getValidWords(str);

    return [allValidWords[0].word, allValidWords[1].word, allValidWords[2].word, allValidWords[3].word, allValidWords[4].word];
}

const highestScoringWord = async (str) => {
    const possibleWords = await getValidWords(str);
    let highestScore = 0;
    let highestScoringWord = '';

    for (let i = 0; i < possibleWords.length; ++i) {
        const currentScore = possibleWords[i].score;

        if (currentScore > highestScore) {
            const currentWord = possibleWords[i].word;
            highestScore = currentScore;
            highestScoringWord = currentWord
        }
    }

    return highestScoringWord;
}

console.log(await highestScoringWord("acdejty"));