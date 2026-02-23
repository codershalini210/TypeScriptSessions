function calculateTotalPrice(items) {
    // let total = 0;
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        total += items[i].quantity * items[i].unitprice;
    }
    return total;
}
var cartItems = [
    { name: "Laptop", quantity: 2, unitprice: 50000 },
    { name: "Mouse", quantity: 3, unitprice: 500 }
];
console.log("Total Price:", calculateTotalPrice(cartItems));
