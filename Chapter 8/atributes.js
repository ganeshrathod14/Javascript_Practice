// HTML OF CODE

// <!DOCTYPE html>
// <html lang="en">
// <head>
//     <meta charset="UTF-8">
//     <meta name="viewport" content="width=device-width, initial-scale=1.0">
//     <link rel="stylesheet" href="index.css">
//     <title>Document</title>
// </head>
// <body>
//     <div id="Box" name="ganesh">
//          This is My name
//     </div>
//     <div >
//         Welcome to Javascript
//     </div>
//     <p id="para" class="paro">
//         heey this is ganesh Rathod Student of qst
//     </p>
// <span id="spann" class="hii"> Welcome to JS <i> <br>  I am Ganesh Rathod </i> </span>
// <script src="insersion_method.js"></script>
// </body>
// </html>

//GetAtribute method

// let div1 = document.querySelector("span")
// console.log(div)

let value = div1.getAttribute("id")
console.log(value)

let value1 = div1.getAttribute("class")
console.log(value1)

let div = document.querySelector("div") // we need to define the tag

let value3 = div.getAttribute("id");
console.log(value3);

let val3 = div.getAttribute("name")
console.log(val3)

let spann = document.querySelector("span")// using quaryselector we need to define the tag
console.log(spann)

let para = document.querySelector('p')
console.log(para.getAttribute("class"))

console.log(para.getAttribute("id"))

//Set Atribute method

let set = document.querySelector("div")
console.log(set.setAttribute("id","newid"))

//Style Node

let style = document.querySelector("div");
console.log(style.style);

let getat = document.querySelector("div");
console.log(getat);

console.log(getat.getAttribute("id"));

console.log(getat.setAttribute("id", "id2"));

console.log(getat.hasAttribute("name")); // finding the atrubute is available or not

console.log(getat.hasAttribute("class"));

console.log(getat.setAttribute("hidden", "true"));

let para1 = document.querySelector("p");
console.log(para1);

console.log(para1.setAttribute("class", "ganesh rathod"));

console.log(para1.removeAttribute("class"));

// console.log(para1.removeAttribute("id"))

console.log(para1.attributes);

let divs = document.getElementsByTagName("div");

console.log(divs);

let div1 = divs[0];
console.log(div1);

let div2 = divs[1];
console.log(div2);

console.log(div2.setAttribute("data-Game", "BGMI"));
console.log(div2.setAttribute("data-Name", "Ganesh"));

console.log(div2.dataset);
