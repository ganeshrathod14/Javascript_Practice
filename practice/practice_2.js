//Problem 1

let age = Number(prompt("enter Your Age"))

let canDrive = ((age)=>{
    return age >= 18 ? true:false
})  

if(canDrive(age))
{
    alert("you can Drive")
    document.write("You Can Able TO Drive Your Car cause Your Age is "+ age )
}
else{
    alert("you Cannot drive")
    document.write("You Can Not Able TO Drive Your Car Your Age is "+ age )
}

//Problem 2

let runagain = true

let canDrive1 = ((age)=>{
    return age >= 18 ? true:false
})  

while(runagain){

    let age = Number(prompt("enter Your Age"))
    
if(canDrive(age))
{
    alert("you can Drive")
    document.write("You Can Able TO Drive Your Car cause Your Age is "+ age )
}
else{
    alert("you Cannot drive")
    document.write("You Can Not Able TO Drive Your Car Your Age is "+ age )
}
runagain = confirm("Do you want to play again")
}

//Problem 3


let playagain = true
while(playagain){
    let number = Number(prompt("Enter a Number"))
if(number <= 4)
{
    location.href = "https://www.google.com"
}
    playagain = confirm("Play Again")
}

//problem 4

let color = prompt("Enter a background color ")
document.body.style.background = color