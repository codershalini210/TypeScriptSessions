interface user{
    name: string;
age: number;
isActive: boolean;
}

let user1:user ={  name:"John",age:32,isActive:true }
function displayUser(u:user) : void{
    console.log("welcome "+u.name)
    console.log("age is "+u.age)
    console.log("isActive : "+ u.isActive)
}
displayUser(user1)
 