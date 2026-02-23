var employee1 = { id: 101, name: 'John', department: "IT", isManager: true };
var employee2 = { id: 102, name: 'Ron', department: "HR", isManager: false };
function printEmployeeDetails(emp) {
    console.log("id: ".concat(emp.id, " name: ").concat(emp.name, " department: ").concat(emp.department, " Manager: ").concat(emp.isManager));
}
printEmployeeDetails(employee1);
