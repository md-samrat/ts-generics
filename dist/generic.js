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
