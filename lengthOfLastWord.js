function lengthOfLastWord(s) {
  let i = s.length - 1;
  let length = 0;

  while (i >= 0 && s[i] === " ") i--;

  while (i >= 0 && s[i] !== " ") {
    length++;
    i--;
  }

  return length;
}

console.log(lengthOfLastWord("   fly me   to   the moon  "))

/**
 * let i = s.length - 1; => for access last index
 * i >= 0   => possible index access is 0
 * while (i >= 0 && s[i] !== " ") => after end space removed then last word is counted after that word when once we reach space it will stop automatically
 */