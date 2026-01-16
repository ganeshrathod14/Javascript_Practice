// practice problem chapter 5
//practice problem 1
// let arr = [1,2,3,4,5,6,7,87,9,54,68,4]
// let a = Number(prompt('enter a number'))
// arr.push(a)
// console.log(arr)

// practice problem 2

// let arr = [1,2,3,4,5,6,7,87,9,54,68,4]
// let a;
// do{
//  a = prompt('enter a number')
//  a = Number.parseInt(a)
// arr.push(a)
// console.log(arr)
// }while(a >= 10)


// practice problem 3
// let arr = [ 10,45,20,798,650,87,95,40,60,34,15,450]
// let n =arr.filter((x)=>{
//     return x %2 !== 0 
// })
//console.log(n)


// PRACTICE PROBLEM 4

// let arr = [ 10,45,20,798,650,87,95,40,60,34,15,450]
// let n =arr.map((x)=>{
//     return x * x 
// })
// console.log(n)


// PRACTICE PROBLEM 5

let arr = [ 1,2,3,4,5,6,7,8,9]
let n =arr.reduce((x1,x2)=>{
    return x1 * x2 
})
console.log(n)