let student = {
    name: "Rahul",
    address: {
        city: "Kolhapur",
        state: "Maharashtra"
    }
};

let {address: {city}} = student;

console.log(city);
