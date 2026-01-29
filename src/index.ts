

//create an array of type number or string
// let arr:number[] | string []=[1,"2",true]
let arr:(number | string) []=[1,"2"]

function getAge(arr:(number|string)[]){
    arr.forEach((a)=>console.log(a))
}
getAge(arr)

