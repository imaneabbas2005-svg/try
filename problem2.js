function parseCSV(csvText) {
    const lines = csvText.trim().split("\n");
    const headers = lines[0].split(",");

    return lines.slice(1).map(line => {
        const values = line.split(",");
        let obj = {};
        headers.forEach((h, i) => {
            let val = values[i].trim();
            if (h === "Result") {
                val = val.toUpperCase() === "TRUE" ? 1 : 0;
            }
            obj[h.trim()] = val;
        });
        return obj;
    });
}

function computeProbabilities(data) {
    let suitCounts = {};
    let animalCounts = {};
    let fruitCounts = {};
    let suitWins = {};
    let animalWins = {};
    let fruitWins = {};

    data.forEach(row => {
        let suit = row["Card Suit"];
        let animal = row["Animal Name"];
        let fruit = row["Fruit"];
        let win = Number(row.Result);

        suitCounts[suit] = (suitCounts[suit] || 0) + 1;
        animalCounts[animal] = (animalCounts[animal] || 0) + 1;
        fruitCounts[fruit] = (fruitCounts[fruit] || 0) + 1;

        suitWins[suit] = (suitWins[suit] || 0) + win;
        animalWins[animal] = (animalWins[animal] || 0) + win;
        fruitWins[fruit] = (fruitWins[fruit] || 0) + win;
    });

    return {
        suitProb: calculateCategoryProb(suitWins, suitCounts),
        animalProb: calculateCategoryProb(animalWins, animalCounts),
        fruitProb: calculateCategoryProb(fruitWins, fruitCounts)
    };
}

function calculateCategoryProb(winObj, countObj) {
    let probObj = {};
    for (let key in countObj) {
        probObj[key] = winObj[key] / countObj[key];
    }
    return probObj;
}

function probabilityToBeatBoss(suit, animal, fruit, probData) {
    const pSuit = probData.suitProb[suit] || 0;
    const pAnimal = probData.animalProb[animal] || 0;
    const pFruit = probData.fruitProb[fruit] || 0;

    const finalProb = pSuit * pAnimal * pFruit;
    return (finalProb * 100).toFixed(2) + "%";
}


const csvText = `
Card Suit,Animal Name,Fruit,Result
Hearts,Lion,Apple,TRUE
Diamonds,Fox,Bananas,FALSE
Spades,Parrot,Mango,TRUE
Clubs,Seal,Papaya,TRUE
Joker,Snake,Watermelon,FALSE
Hearts,Fox,Mango,FALSE
Diamonds,Seal,Papaya,FALSE
Spades,Lion,Watermelon,TRUE
Clubs,Parrot,Apple,FALSE
Joker,Snake,Bananas,TRUE
Hearts,Seal,Watermelon,TRUE
Diamonds,Lion,Papaya,FALSE
Spades,Parrot,Bananas,FALSE
Clubs,Fox,Mango,TRUE
Joker,Snake,Apple,FALSE
Hearts,Parrot,Papaya,TRUE
Diamonds,Lion,Watermelon,FALSE
Spades,Seal,Mango,TRUE
Clubs,Fox,Apple,FALSE
Joker,Snake,Bananas,FALSE
Hearts,Lion,Bananas,TRUE
Diamonds,Fox,Watermelon,FALSE
Spades,Seal,Apple,TRUE
Clubs,Parrot,Mango,FALSE
Joker,Snake,Papaya,FALSE
Hearts,Parrot,Watermelon,TRUE
Diamonds,Seal,Bananas,FALSE
Spades,Lion,Papaya,TRUE
Clubs,Fox,Apple,FALSE
Joker,Snake,Mango,FALSE
Hearts,Seal,Bananas,TRUE
Diamonds,Parrot,Apple,FALSE
Spades,Lion,Watermelon,TRUE
Clubs,Fox,Papaya,FALSE
Joker,Snake,Mango,FALSE
Hearts,Parrot,Bananas,TRUE
Diamonds,Lion,Apple,FALSE
Spades,Seal,Watermelon,TRUE
Clubs,Fox,Papaya,FALSE
Joker,Snake,Mango,FALSE
Hearts,Lion,Watermelon,TRUE
Diamonds,Fox,Bananas,FALSE
Spades,Seal,Papaya,TRUE
Clubs,Parrot,Mango,FALSE
Joker,Snake,Apple,FALSE
Hearts,Fox,Watermelon,TRUE
Diamonds,Seal,Bananas,FALSE
Spades,Lion,Papaya,TRUE
Clubs,Parrot,Apple,FALSE
Joker,Snake,Mango,FALSE
Hearts,Seal,Watermelon,TRUE
Diamonds,Lion,Papaya,FALSE
Spades,Parrot,Bananas,FALSE
Clubs,Fox,Mango,TRUE
Joker,Snake,Apple,FALSE
Hearts,Parrot,Papaya,TRUE
Diamonds,Seal,Watermelon,FALSE
Spades,Lion,Bananas,TRUE
Clubs,Fox,Apple,FALSE
Joker,Snake,Mango,FALSE
Hearts,Seal,Bananas,TRUE
Diamonds,Parrot,Apple,FALSE
Spades,Lion,Watermelon,TRUE
Clubs,Fox,Papaya,FALSE
Joker,Snake,Mango,FALSE
Hearts,Parrot,Bananas,TRUE
Diamonds,Lion,Apple,FALSE
Spades,Seal,Watermelon,TRUE
Clubs,Fox,Papaya,FALSE
Joker,Snake,Mango,FALSE
Hearts,Lion,Watermelon,TRUE
Diamonds,Fox,Bananas,FALSE
Spades,Seal,Papaya,TRUE
Clubs,Parrot,Mango,FALSE
Joker,Snake,Apple,FALSE
Hearts,Fox,Watermelon,TRUE
Diamonds,Seal,Bananas,FALSE
`;

const data = parseCSV(csvText);

const probData = computeProbabilities(data);

console.log(probabilityToBeatBoss("Hearts", "Lion", "Mango", probData));
console.log(probabilityToBeatBoss("Joker", "Snake", "Apple", probData));
console.log(probabilityToBeatBoss("Clubs", "Parrot", "Mango", probData));