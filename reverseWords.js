// Reverse Words in a Sentence
function reverseWords(sentence) {
  return sentence.split(' ').reverse().join(' ');
}

const input = "Hello World from OpenAI";
const output = reverseWords(input);
console.log(output); // Output: "OpenAI from World Hello"

function reverseEachWord(sentence) {
  return sentence
    .split(" ")
    .map(word => word.split("").reverse().join(""))
    .join(" ");
}
const input2 = "Hello World from OpenAI";
const output2 = reverseEachWord(input2);
console.log(output2); // Output: "olleH dlroW morf IAnepO"