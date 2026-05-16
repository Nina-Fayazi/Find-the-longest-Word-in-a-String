//         Program
// -------------------------
// Input        |   Output
// Sentence     |  Number (max word length)

// 1. Start
// 2. Split the sentence into words
// 3. Set maxLength = 0
// 4. Loop through each word:
//    - If word length > maxLength:
//        - update maxLength
// 5. Return maxLength
// 6. End

function findLongestWord(str) {
    let words = str.split(" ");
    let maxLength = 0;

    for (let i = 0; i < words.length; i++) {
        if (words[i].length > maxLength) {
            maxLength = words[i].length;
        }
    }

    return maxLength;
}

// Tests
console.log(findLongestWord("The quick brown fox jumped over the lazy dog")); // 6
console.log(findLongestWord("May the force be with you")); // 5