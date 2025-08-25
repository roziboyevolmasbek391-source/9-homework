function func(arr) {
  let num1 = arr[0];
  let num2 = arr[1];
  let result = 0;

  for (let i = 0; i < num2; i++) {
    result += num1; 
  }

  return result;
}

console.log(func([3, 4])); 
console.log(func([2, 4])); 
console.log(func([5, 6])); 
