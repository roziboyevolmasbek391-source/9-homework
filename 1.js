function numberSplit(num) {
  const left = Math.floor(num / 2);
  const right = Math.ceil(num / 2);
  return [left, right];
}

console.log(numberSplit(4));   
console.log(numberSplit(11));  
console.log(numberSplit(-9));  
