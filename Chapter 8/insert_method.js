let inse = document.getElementsByTagName("div");
let div1 = inse[0];
console.log(div1);
let div2 = inse[1];
console.log(div2);
div1.insertAdjacentHTML("beforebegin", "<h2> BeforeBegin </h2>");
div1.insertAdjacentHTML("beforeend", "<h2> BeforeEnd </h2>");
div1.insertAdjacentHTML("afterbegin", "<h2> AfterBegin </h2>");
div1.insertAdjacentHTML("afterend", "<h2> afterEnd  </h2>");

let div3 = document.createElement("div");
console.log(div3);
document.body.appendChild(div3);
div3.innerHTML = " <h1> Hello World </h1> ";
div3.style.color = "blue";

div3.setAttribute("id", "pgr");
div3.setAttribute("class", "Pgr2");

div3.insertAdjacentHTML("beforebegin", "<b> BeforeBegin </b>");
div3.insertAdjacentHTML("afterend", "<b> afterend </b>");
// div3.insertAdjacentHTML("beforebegin"," BeforeBegin ")
// div3.insertAdjacentHTML("beforebegin"," BeforeBegin ")

let allb = document.querySelectorAll("b")
b1 = allb[0]
console.log(b1)
b1.style.color = " Red "
b2 = allb[1]
console.log(b2)
b2.style.color = " brown "


