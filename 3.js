function minmax(arr) {
    let min = arr[0];
    let max = arr[0];

  for (let i = 1 ; i < arr.length; i++){
    if (arr[i] < min){
        min = arr[i];
        }
    if (arr[i] > max){
        max = arr[i];
        }
    }
    return [min,max];
    

}

console.log(minmax([1, 2, 3, 4, 5])); 
console.log(minmax([2334454, 5]));          
console.log(minmax([7]));                   
console.log(minmax([-10, 0, 10, 99, -5]));