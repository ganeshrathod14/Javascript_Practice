// let a = prompt ("Whats your age")
// a = Number.parseInt(a)
// if (a >= 18)
//     {
//             alert ("You are eligible")
//     }
//     else 
//     {
//         alert ("You Are Not eligible")
//     }

//--------------------if__Else if__Else-------------------


// let a = Number(prompt ("enter  first number"))
// let b = Number(prompt ("enter second Number"))
// let c = a + b;
// if (c % 2 == 0)
// {
//     alert (" this is even Number "+ c)
// }
// else
// {
//     alert("this is Odd Number " + c)
// }

// console.log("completed !!")

//------ if elseif else --------------------------
// student grade

alert("enter Your Five Subject Marks")
let a = Number(prompt("sub 1"))
let b = Number(prompt("sub 2"))
let c = Number(prompt("sub 3"))
let d = Number(prompt("sub 4"))
let e = Number(prompt("sub 5"))

const sum = a+b+c+d+e

per = (sum / 500) * 100

if( per >= 90 && per <= 100 )
{
    alert(" You have Grade A with prcentage "+per+"%")
}
else if( per >= 80 && per <=89)
{
    alert(" You have Grade B with prcentage "+per+"%")
}
else if( per >= 70 && per <=79)
{
    alert(" You have Grade B with prcentage "+per+"%")
}
else if( per >= 60 && per <=69)
{
    alert(" You have Grade B with prcentage "+per+"%")
}
else if( per >= 35 && per <=59)
{
    alert(" You have Grade B with prcentage "+per+"%")
}
else if( per >= 10 && per <=34)
{
    alert(" You are Failed with "+per+"%")
}
else 
{
    alert(" Fail Ho BC "+per+"% Par Mar Ja Kahi Jake")
}

console.log("Congratulation !!")