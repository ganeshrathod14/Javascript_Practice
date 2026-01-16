// Alert 
// alert("Hello Welcome To JavaScript") //Ye ek popup box hota hai jo screen par show hota hai.


// Prompt 
// prompt() JavaScript ka ek built-in function hai jo user se input lene ke liye use hota hai
// alert("Enter the valua of a")
// let a = Number(prompt("Enter the valua A "))
// alert("you entered the value type of "+(typeof a))
// document.write(a)


// Conform 
//“JavaScript me confirm() function ka use user se confirmation lene ke liye kiya jata hai. Ye ek popup box show karta hai jisme OK aur Cancel button hota hai. OK par true return hota hai aur Cancel par false.”

alert("Enter the valua of a")
let a = Number(prompt("Enter the valua A "))
alert("you entered the value type of "+(typeof a))
let write = confirm("Do You Want to write on a Page")
if(write){
    document.write(a)
}
else{
    document.write("Please Allow Me To write on a page ")
}


