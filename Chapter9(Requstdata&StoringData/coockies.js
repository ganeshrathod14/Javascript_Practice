// console.log(document.cookie);
// document.cookie = "Name=ganesh365184";
// document.cookie = "Name2=Ganesh2465484";
// document.cookie = "Name=ganesh123";
let key = prompt("Enter Your Key");
let value = Number(prompt("Enter your value"));
document.cookie = `${encodeURIComponent(key)}=${encodeURIComponent(value)}`;
console.log(document.cookie);
