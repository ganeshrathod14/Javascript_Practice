// syncronise example
let name = prompt("What is Your Name");
let age = prompt("what is your age");
let color = prompt("what is your favourite color");

console.log(
  name + " is " + age + " year old and " + " his favourite color is " + color
);

// asyncronise example
console.log("start")
setInterval(function() {                                     // execute after a intervel time
    alert("Hey i am good")
},3000)
console.log("End")

function loadscript(src, callback) {
  let script = document.createElement("script");
  script.src = src;

  script.onload = function () {
    console.log("Script SRC is loaded ", src);

    if(typeof callback === "function")
    {
        callback(src)
    }
  };

  script.onerror = () => {
    console.log("Script load fail", src);
  };
  document.body.appendChild(script);
}

const ganesh = (src) => {
  alert("Ganesh Rathod" + src);
};

const rathod = (src) => {
  console.log("sonika rathod" + src);
};

loadscript(
  "https://cdn.jsdelivr.net/nzzdfvm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js",ganesh
);

function onloadscript(src, callback) {
  let script = document.createElement("script");
  script.src = src;

  script.onload = () => {
    console.log("script Loaded", src);
    if (typeof callback === "function") {
      callback(null, src);
    }
  };

  script.onerror = () => {
    console.log("Cript is Not Loaded url ", src);
    callback(new console.error(" Src Got Some Error"));
  };
  document.body.appendChild(script);
}
const addImage = () => {
  let img = document.createElement("img");
  img.src =
    "https://i.pinimg.com/1200x/1f/cf/89/1fcf89ba3bd2da9d478038cd02fcf2fc.jpg";
  img.alt = "lion image";
  img.style.display = "block";
  img.style.marginTop = "20px";

  img.onload = () => {
    console.log("image loaded Succesfully");
  };

  img.onerror = () => {
    console.log("Failed to load Image");
  };

  document.body.appendChild(img);
};

onloadscript(
  "https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js",
  addImage
);
