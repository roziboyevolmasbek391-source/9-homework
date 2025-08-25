function firsttoq(arr) {
    let found = arr.find(n => n % 2 === 1);
return found;
}


console.log(firsttoq([123, 42, 93, 21, 11])); 
console.log(firsttoq([4, 12, 42, 9, 12, 3]));
console.log(firsttoq([2, 4, 6, 8])); 