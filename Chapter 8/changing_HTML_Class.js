let div = document.createElement("div")
document.body.appendChild(div)
div.textContent = "Gannu"

let span = document.createElement("span")
span.textContent = " Hey Iam Ganesh "
div.appendChild(span)

span.setAttribute("class","yellow")

div.setAttribute("class","bg text-dark")

console.log(div.classList) // shpwing class list 

//div.classList.remove("bg") // for removing specific class from stylesheet

div.classList.add("add")


//toggle :- it can be rempve if the class is avaible in class list Either add the class 
// div.classList.toggle("bg") // removing and adding class by Toggle 

div.classList.contains("bg")