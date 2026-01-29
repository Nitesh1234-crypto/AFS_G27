"use strict";
//difference between interface and type
Object.defineProperty(exports, "__esModule", { value: true });
let obj = {
    name: "Nitesh",
    empId: "CB2023_Nit",
    dept: "IT",
    company: "infosys",
    salary: "500k"
};
function printManagerName(manager) {
    return manager.name;
}
printManagerName(obj);
let ceoObj = {
    name: "Nitesh",
    empId: "CB2023_Nit",
    dept: "IT",
    company: "nielson",
    projectId: "he34_07",
    member: 4,
    salary: "500k"
};
function printCeoId(ceo) {
    return ceo.empId;
}
console.log(printCeoId(ceoObj));
//# sourceMappingURL=script.js.map