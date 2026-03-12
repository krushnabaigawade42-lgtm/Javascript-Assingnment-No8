let company = {
    employees: [],

    addEmployee: function(name, position){
        this.employees.push({name:name, position:position});
    }
};

company.addEmployee("Rahul","Manager");
company.addEmployee("Sneha","Developer");

console.log(company.employees);