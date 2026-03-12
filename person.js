let person = {
    name: "Amit",
    age: 22,

    show: function(){
        console.log(this);
    }
};

person.show();