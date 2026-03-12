let account = {
    balance: 1000,

    updateBalance: function(amount){
        this.balance = this.balance + amount;
    }
};

account.updateBalance(500);

console.log(account.balance);