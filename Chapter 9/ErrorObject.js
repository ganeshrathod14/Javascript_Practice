try {
    
    let age = Number(prompt("Enter Your Age"))
    if(age>150)
    {
        throw new ReferenceError("This Is probably not Possible ")
    }
    
} catch (error) {
    console.log(error.name)
    console.log(error.message)
    console.log(error.stack)
}

console.log("script still running")