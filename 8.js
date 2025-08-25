function spelling(harf) {
  let result = [];
  for (let i = 1; i <= harf.length; i++) {
    result.push(harf.slice(0, i));
  }
  return result;
}

console.log(spelling("bee"));     
console.log(spelling("happy"));   
console.log(spelling("eagerly")); 