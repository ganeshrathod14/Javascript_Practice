let arr = [1,2,3,4,5,6,7,8,9]
// let arr3 = arr.reduce((h1,h2)=>{
//     return h1 + h2
// })
const reduce_func = ((h1,h2)=>{
return h1+h2
})
let arr2 = arr.reduce(reduce_func)
console.log(arr2)