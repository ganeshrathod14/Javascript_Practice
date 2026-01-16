console.log("log")
console.info("info")
console.warn("warning")
console.error("Error")
console.assert("arr" !=false)
console.assert("assert" == false)

console.time("For Loop")

for (let i=0;i<5;i++)
{
    console.log(233)
}

console.timeEnd("for Loop")

console.time("while loop")

let i=0;
while(i<500)
{
    console.log(233)
    i++;

}

let arr = [
    {name:'g', age:25, adress:'thane'},
    {name:'h', age:26, adress:'nanded'},
    {name:'i', age:27, adress:'latur'}
    
]
console.table(arr)