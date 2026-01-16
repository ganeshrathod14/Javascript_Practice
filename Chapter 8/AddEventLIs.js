let a = function (e) {
    console.log(e)
    console.log(e.type , e.clientX , e.clientY)
//   alert(" Hello World 1 ");
};

btn.addEventListener("click", a);

// let b = function (e) {
//   alert(" Hello World 2 ");
// };


// btn.addEventListener("click", b);

//let c = prompt("Enter a number ");

// if (c == "2") {
//   btn.removeEventListener("click", a);
// }

// btn.addEventListener('click',function () {
//     this.style.background = "azure"
// })

// btn.addEventListener('click' , (e)=> {
//     e.target.style.color = "Brown"
// })