let div = document.createElement("div");
console.log(div);
document.body.appendChild(div);
div.innerHTML = " <h1>Ganesh Rathod</h1> ";
div.setAttribute("class", "container");
div.setAttribute("onmouseenter","console.log('Container Ke Andar Mouse Gaya')");
div.setAttribute("onClick", "console.log('Container Mai Click Hua')");

let button = document.createElement("button");
console.log(button);
div.appendChild(button);
button.textContent = "Click me ";
button.setAttribute("Onclick", "alert('Hello')");
//button.setAttribute("onclick" , "let a = 6 ; console.log(a)")


let a = document.getElementsByClassName("container")[0]
a.onclick = () => {
    a.innerHTML=" Hello World "
}