function countTrue(arr) {
  let count = 0;
  for (let qiymat of arr) {
    if (qiymat === true) {
      count++;
    }
  }
  return count;
}

console.log(countTrue([true, false, false, true, false])); 
console.log(countTrue([false, false, false, false]));      
console.log(countTrue([]));                               
