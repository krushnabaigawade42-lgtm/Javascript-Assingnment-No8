let student = {
    name: "Sneha",
    marks: 90,

    display: function(){
        console.log("Name:", this.name);
        console.log("Marks:", this.marks);
    }
};

student.display();