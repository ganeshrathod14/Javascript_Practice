// let b = document.body
// console.log("the  child of B is : ",b.firstChild)
// console.log(" the element child of a b is : ", b.firstElementChild)

// TABLE BASE NEVIGATION
// let t = document.body.firstElementChild.firstElementChild

// console.log(t)
// console.log(t.rows)
// console.log(t.caption)
// console.log(t.tHead.firstElementChild)
// console.log(t.tFoot)
// console.log(t.tBodies)
// console.log(t.rows[0].rowIndex)

// console.log(typeof document)
// console.log(typeof window )

let tcard = document.getElementById("firstcard")
tcard.style.color = "red"

let ctext = document.querySelectorAll(".card-text")
ctext[0].style.color = "#03045e"
ctext[1].style.color = "#283618"
ctext[2].style.color = "#005f73"

console.log(tcard)
console.log(ctext)

console.log(document.querySelector(".navbar").getElementsByTagName("a"))

let ebtn = document.getElementsByClassName("btn-primary")
ebtn[0].style.color = "#fb5607"



