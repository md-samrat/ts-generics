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