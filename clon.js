let student = {name:"Sneha", age:19};

let clone = {...student};

clone.age = 21;

console.log("Original:", student);
console.log("Clone:", clone);