let arr=["dog","cat","mouse","hampter","rabbit"];
console.log(arr);

arr.push("parrot");
console.log(arr); // Add "parrot" to the end of the array

arr.pop();
console.log(arr); // Remove the last element from the array

arr.shift();
console.log(arr); // Remove the first element from the array

arr.unshift("tiger");
console.log(arr); // Add "tiger" to the beginning of the array

let i = arr.indexOf("hampter");
arr.splice(i, 1, "hamster"); // (index, number of elements to remove, elements to add)
console.log(arr); // Correct "hampter" with "hamster"