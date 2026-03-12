let student = {
    name: "Rahul",
    age: 20,
    marks: 80
};

for(let key in student){
    console.log(key + " : " + student[key]);
}