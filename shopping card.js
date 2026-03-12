let cart = {
    products: [
        {name:"Shoes", price:1000},
        {name:"Shirt", price:500}
    ],

    totalBill: function(){
        let total = 0;

        for(let i=0;i<this.products.length;i++){
            total += this.products[i].price;
        }

        return total;
    }
};

console.log(cart.totalBill());