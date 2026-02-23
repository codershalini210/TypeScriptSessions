import { Product } from "./product";
import { products } from "./product";

export function filterProductsByCategory(products:Product[],category:string):Product[]
{
    return products.filter((p)=>p.category ===category)
}
console.log(filterProductsByCategory(products,"Food"))