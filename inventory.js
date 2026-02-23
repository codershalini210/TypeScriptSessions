"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.filterProductsByCategory = filterProductsByCategory;
var product_1 = require("./product");
function filterProductsByCategory(products, category) {
    return products.filter(function (p) { return p.category === category; });
}
console.log(filterProductsByCategory(product_1.products, "Food"));
