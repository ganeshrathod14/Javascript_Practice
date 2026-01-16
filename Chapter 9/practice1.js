// const loadscript = (src,callback) => {
//     let script = document.createElement("script")
//     script.src = src;

//     script.onload = () => {
//         console.log("Script loaded successful" , src)
//         if(typeof script === "function")
//         {
//             callback(src)
//         }
//     }

//     script,onerror = () => {
//         console.log("Script Occured some error", src)
//         callback(new console.error("src got some Error"))
//     }
//     document.body.appendChild(script)
// }
// let gannu =(()=>{
//     console.log("print some Songs")
// })

// onloadscript("https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js",gannu)

const loadscript = (src) => {
  return new Promise((resolve, reject) => {
    let script = document.createElement("script");
    script.type = "text/javascript";
    script.src = src;

    script.onload = () => {
        console.log("Script Loaded Succesfully")
      resolve("success");
    };

    script.onerror = () => {
      reject(new Error("Script Failed to load"))
    };
    document.body.appendChild(script)
  });
};

let p1 = loadscript(
  "https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js"
);

p1.then((value) => {
  console.log(" Then Block",value);
  return loadscript("https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js")
}).then((value) => {
    console.log("Second Script Is Ready")

})
.catch((error) => {
    console.log("catch block error is done",error)
})


