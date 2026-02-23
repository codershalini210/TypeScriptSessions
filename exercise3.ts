let user ={name:'John',email:'john@gmail.com'}
function greetUser( u:{name:string,email:string}):string{
    return  u.name+"--"+u.email            //+"--"+u.address
}
console.log(greetUser({name:'Ron'}))