interface item
{   name:string,
    quantity:number,
    unitprice:number
}
function calculateTotalPrice(items:item[]):number {
    // let total = 0;
    let total:number = 0 
    for (let i = 0; i < items.length; i++) {
        total += items[i].quantity * items[i].unitprice;
    }
    return total;
}
const cartItems:item[] = [
    { name: "Laptop", quantity: 2, unitprice: 50000 },
    { name: "Mouse", quantity: 3, unitprice: 500 }
];
console.log("Total Price:", calculateTotalPrice(cartItems));