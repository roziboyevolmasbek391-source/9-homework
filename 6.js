function returnVowel(arr) {
  let unli = "aeiou";   
  let result = [];

  for (let harf of arr) {
    let onlyunli = "";
    for (let char of harf) {
      if (unli.includes(char)) {
        onlyunli += char;
      }
    }
    result.push(onlyunli);
  }

  return result;
}

console.log(returnVowel(["Assalomu alaykum", "salom", "Najot ta'lim"])); 


console.log(returnVowel(["Toshkent"])); 

