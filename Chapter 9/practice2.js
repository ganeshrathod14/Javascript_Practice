// loadscript = (src,callback) => {
//     let script = document.createElement("script")
//     script.src = src;

//     script.onload = () => {
//         console.log("script loaded Successfully",src)
//     }

//     script.onerror = () => {
//         console.log("Script Got some Error " , src)
//     }                                                                                            

//     document.body.appendChild(script)
// }


// loadscript("https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js")


let promise = new Promise ((resolve,reject) => {
setTimeout(() => {
    resolve("value 1")
},5000)
})
let promise1 = new Promise ((resolve,reject) => {
setTimeout(() => {
    resolve("value 2")
},2000)
})

let promise2 = new Promise ((resolve,reject) => {
setTimeout(() => {
    resolve("value 3")
},3000)
})

let promise3 = new Promise ((resolve,reject) => {
setTimeout(() => {
    reject("Rejected ")
    // resolve("value 4")
},1000)
})

let promise4 = new Promise ((resolve,reject) => {
setTimeout(() => {
    resolve("value 5")
},5000)
})

// let promise_all = Promise.all([promise,promise1,promise2,promise3,promise4])

// promise_all.then((value) => {
//     console.log(value)
// })


// let promise_all = Promise.allSettled([promise,promise1,promise2,promise3,promise4])

// promise_all.then((value) => {
//     console.log(value)
// })


// let promise_all = Promise.race([promise,promise1,promise2,promise3,promise4])

// promise_all.then((value) => {
//     console.log(value)
// })

// let promise_all = Promise.any([promise,promise1,promise2,promise3,promise4])

// promise_all.then((value) => {
//     console.log(value)
// })


//there are 6 static apis in javascript
// 1) Resolve  
// 2) Reject
// 3) all
// 4) AllSetteled
// 5) Race
// 6) Any




