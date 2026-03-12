let account = {
    name: "Rahul",
    balance: 1000,

    deposit: function(amount){
        this.balance += amount;
    },

    withdraw: function(amount){
        this.balance -= amount;
    }
};

account.deposit(500);
account.withdraw(200);

console.log(account.balance);