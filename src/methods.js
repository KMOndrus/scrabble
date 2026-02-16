import {validWordUrl, generateLetterScoring} from "./constants.js";

export const scoreWord = (str) => {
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

export const getValidWords = async (str) => {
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

export const getFiveValidResults = async (str) => {
    const allValidWords = await getValidWords(str);

    return [allValidWords[0].word, allValidWords[1].word, allValidWords[2].word, allValidWords[3].word, allValidWords[4].word];
}

export const highestScoringWord = async (str) => {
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

export const validWordsByScore = async (str) => {
    const allValidWords = await getValidWords(str);

    const validWordsByScore = allValidWords.sort((a, b) => b.score - a.score);
    return validWordsByScore.map(currentWord => currentWord.word);
}