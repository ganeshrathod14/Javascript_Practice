// chapter 2 PS
// problem 1
/*
let a = prompt("enter Your Age");

if ( a > 10 && a < 20)
{
    console.log("your age lies Betwoon 10 And 20")
}
else
{
    console.log("your age dosent lies Betwoon 10 And 20")
}
*/

//---------- Switch case ----------------
/*
let age = Number(prompt("enter Your age"))

switch(age)
{
    case 12:
        console.log("your age is 12")
        break;
    case "13":
        console.log("your age is 13")
        break;
    case '14':
        console.log("your age is 14")
        break;
    case '16':
        console.log("your age is 15")  
        break;
        default:
            console.log("your age is not special")      
}
*/

//-----------------divisible-------------------
/* 
let num = Number(prompt("enter a number"))
if (num % 2 == 0 && num % 3 == 0)
{
alert(" the number is divisible for 2 and 3")
}
else
    {
alert(" the number is not divisible for 2 and 3")
}
//----------------------- Not devisible -----------

let num = Number(prompt("enter a number"))
if (num % 2 == 0 || num % 3 == 0)
{
alert(" the number is divisible for 2 and 3")
}
else
    {
alert(" the number is not divisible for 2 and 3")
}

*/
//-------------------- Ternary Operator ------------

let age = prompt("enter age")
let a = age > 18 ? " You can drive" : " you cant drive"
alert(a)