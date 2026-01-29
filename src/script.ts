
//difference between interface and type

//1. with type you can create union and intersaction type with two or more than two different type and interface but not with interface.

interface Employee{
    name:string,
    empId:string,
    dept:string,
    company:string,
    salary:string
}
interface TeamLead{
    name:string,
    empId:string,
    dept:string,
    projectId:string
    company:string,
    member:number
}
//create a type which has property of both empl and Teamlead.
// interface Manager= Employee | Teamlead;
type Manager = Employee | TeamLead;

let obj:Manager ={
   name:"Nitesh",
   empId:"CB2023_Nit" ,
   dept:"IT",
   company:"infosys",
   salary:"500k"
  
  
}
function printManagerName(manager:Manager):string{
    return manager.name;
}
printManagerName(obj);

type CEO = Employee & Manager;
let ceoObj:CEO= {
   name:"Nitesh",
   empId:"CB2023_Nit" ,
   dept:"IT",
   company:"nielson",
   projectId:"he34_07",
   member:4,
   salary:"500k"
}
function printCeoId(ceo:CEO){
    return ceo.empId;
}
console.log(printCeoId(ceoObj))