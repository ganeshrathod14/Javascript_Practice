// let x = function () {
//   alert("clicked on first button ");
// };

// let y = function () {
//   alert("clicked on second button");
// };

// btn.addEventlistener("click", x)[0];
// btn.addEventlistener("click", y)[1];
//////////////////////////// The Ways to accesing Links and tabs //////////////////////
// let ig = document.getElementById("ig")

// ig.addEventListener("click", () => {
//   window.location = "https://www.instagram.com/", "_blank";
// });

// let fb = document.getElementById("fb")

// fb.addEventListener('click',() =>  {
//   window.location.href = "https://www.facebook.com/ ", "_blank"
// })


// For new Tab 
// let ww = document.getElementById("ww")

// ww.addEventListener('click' , () => {
//   window.open("https://web.whatsapp.com/","_blank")
// })


//Toggle Method 
// setInterval(async function () {
//   document.querySelector("#bulb").classList.toggle("bulb")
// },2000)


let bulb = document.querySelector("#bulb");
let colors = ["red", "green", "blue"];
let index = 0;

setInterval(() => {
  bulb.classList.remove("red", "green", "blue");
  bulb.classList.add(colors[index]);

  index = (index + 1) % colors.length;
}, 2000);
