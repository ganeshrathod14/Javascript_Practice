let a = document.getElementsByTagName("div")[0];
console.log(a);

// a.innerHTML = a.innerHTML + "<h1> Hello World <h1>";

// let div2 = document.createElement("div")[1]
// div2.innerHTML = " <!-- <h1> hiii this is second </h1> --!>"

let div = document.createElement("div");
div.innerHTML = "<h1>  Hello World </h1>";
div.style.color = " blue "
// a.appendChild(div); // append at the end of node
// a.prepend(div); //Insert at the beginnig of code
// a.before(div) //Insert Before node
// a.after(div) //insert After Node
// a.replaceWith(div) //Replace Node with the given node 