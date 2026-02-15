"use strict";
// without generic 
function logString(data) {
    console.log(data);
}
logString('hello');
function logNumber(data) {
    console.log(data);
}
logNumber(19);
function logBoolean(data) {
    console.log(data);
}
logBoolean(true);
// with generic
function logData(data) {
    console.log(data);
}
logData('Hello World');
logData(123);
logData(false);
const api = {
    success: true,
    id: 1,
    data: "Api 1 data."
};
console.table(api);
const api2 = {
    success: true,
    id: 2,
    data: {
        name: 'alice',
        age: 23
    }
};
console.table(api2);
