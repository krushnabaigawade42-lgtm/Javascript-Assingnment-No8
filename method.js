let person = {
    firstName: "Rahul",
    lastName: "Patil",

    fullName: function(){
        console.log(this.firstName + " " + this.lastName);
    }
};

person.fullName();