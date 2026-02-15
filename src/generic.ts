// without generic 
function logString(data:string):void{
    console.log(data)
}
logString('hello')
function logNumber(data:number):void{
    console.log(data)
}
logNumber(19)
function logBoolean(data:boolean):void{
    console.log(data)
}
logBoolean(true)

// with generic

function logData <T>(data:T){
    console.log(data)
}

logData<string>('Hello World')
logData<number>(123)
logData<boolean>(false)

// generics with interface

interface ApiResponse <T> {
    success:boolean;
    id:number;
    data: T
}

const api:ApiResponse <string> = {
    success:true,
    id:1,
    data:"Api 1 data."
}
console.table(api)

const api2:ApiResponse <{name:string,age:number}> = {
    success:true,
    id:2,
    data:{
        name:'alice',
        age:23
    }
}
console.table(api2)