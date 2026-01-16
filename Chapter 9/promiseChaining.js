// let p1 = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     console.log("resolve after 2 sec");
//     resolve(6521);
//   }, 2000);
// });

// p1.then((value) => {
//   console.log(value);
//   let p2 = new Promise((resolve, reject) => {
//     resolve("Promise 2");
    
//   });
//   return p2;
// })
//   .then((value) => {
//     console.log("we are Done");
//     return 2;
//   })
//   .then((value) => {
//     console.log("We are pakka done");
//   });


let p1 = new Promise((resolve) => {
  setTimeout(() => resolve("Promise 1"), 1000);
});

let p2 = new Promise((resolve) => {
  setTimeout(() => resolve("Promise 2"), 2000);
});

let p3 = new Promise((resolve) => {
  setTimeout(() => resolve("Promise 3"), 3000);
});

// Sirf p2 ki value chahiye
// p2.then((value) => {
//   console.log(value);
// });

Promise.all([p1,p2,p3]) // Promise all sabhi values ko hold karke rakhta hai aur jaise hi last value ati
.then((values) => {         // ak sath output deta hai
    console.log(values)

    values.forEach((value) => {
        console.log(value)
    });
})


p1.then(v => console.log("p1:", v));    // ye sabhi perticular time ke baad output deti hai
p2.then(v => console.log("p2:", v));
p3.then(v => console.log("p3:", v));
