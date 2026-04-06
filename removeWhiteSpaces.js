// function removeWhiteSpaces(str) {
//   return str.replace(/\s+/g, "");
// }

// console.log(removeWhiteSpaces("  Hello   World  JS  "));
// "HelloWorldJS"
// console.log("Hello\tWorld");

function removeWhiteSpaces(str) {
  let result = "";

  for (ch of str) {
    if (ch !== " ") {
      result += ch;
    }
  }
  return result;
}
console.log(removeWhiteSpaces("  Hello\tWorld    JS  "));