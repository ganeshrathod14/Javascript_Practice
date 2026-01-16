document.body.innerHTML = "<h1>Hello World </h1>"

let a = setTimeout(function(){
    if("yes" === b)
    alert("heyy I am in timeout")
}, 2000)
// clearTimeout(a)
console.log(a)

let b = prompt("do You want to Run the Timeout")
if("No" == b)
{
    clearTimeout(a)
}
console.log(5000, b )

// using function setTimeout method 

const sum = (a,b,c) => {
    console.log("yes ai am running " ,( a + b + c))
    
}
let sum2 = setTimeout(sum,1000, 5 , 6 , 7 )

console.log(sum2)


// Set timeout and clear timeout using function 
let prop = prompt("Enter For Set Timeout Yes / No")

let timeoutId;

if (prop == "Yes")
{
    timeoutId = setTimeout(()=>{
        let al = alert("Timeout is set after 6 second ")
    },5000)
}
else if(prop == "No")
{
    setTimeout(()=>{
    clearTimeout(timeoutId)
    alert("Tiemout has been cleared after 3 second ")
    
    },3000)
}
else
{
    setTimeout(()=>{
        alert("Invalid Input ")
    },2000)
}

console.log(timeoutId)



// set Interval Like While Infinite loop 
setInterval(()=>{
    alert("Set Interval ")
},3000)
