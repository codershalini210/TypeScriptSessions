interface Employee{
    id:number,
    name:string,
    department:string,
    isManager:boolean
}
let employee1:Employee={id:101,name:'John',department:"IT", isManager:true}
let employee2:Employee={id:102,name:'Ron',department:"HR",isManager:false}
function printEmployeeDetails(emp:Employee): void
{
    
    console.log(`id: ${emp.id} name: ${emp.name} department: ${emp.department} Manager: ${emp.isManager}`)
}

printEmployeeDetails(employee1)


