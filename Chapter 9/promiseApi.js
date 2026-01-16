// const p1 = new Promise((resolve,reject) => {
//     setTimeout(() => {
//         resolve("value 1")
//     },1000)
// })

// const p2 = new Promise((resolve,reject) => {
//     setTimeout(() => {
//         // resolve("value 2")
//         reject(new Error("Error"))
//     },2000)
// })

// const p3 = new Promise((resolve,reject) => {
//     setTimeout(() => {
//         resolve("value 3")
//     },3000)
// })

// // p1.then((value) => {         // Normal method of calling promises
// //     console.log(value)
// // })
// // p2.then((value) => {
// //     console.log(value)
// // })
// // p3.then((value) => {
// //     console.log(value)
// // })

// // Promise.all method that create an array for storing promises

// // const promise_all = Promise.all([p1,p2,p3])
// // promise_all.then((value) => {
// //      console.log(value)
// // })

// // promise.allSetteled this method is user for seprate the rejected function of promise
// const promise_all = Promise.allSettled([p1,p2,p3])
// promise_all.then((value) => {
//      console.log(value)
// })

let promise = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("value 1");
  },2000);
});

let promise1 = new Promise((resolve, reject) => {
  setTimeout(() => {
    reject("Error");
    //resolve("value 2")
  },1000);
});

let promise2 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("value 3");
  },3000);
});

let promise3 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("value 4");
  },4000);
});

// promise.then((value) => {
//   console.log(value);
// });
// promise1.then((value) => {
//   console.log(value);
// });
// promise2.then((value) => {
//   console.log(value);
// });
// promise3.then((value) => {
//   console.log(value);
// });
//

// promise.all is used for find all values erors shoe nahi karta
// const promise_all = Promise.all([promise, promise1, promise2, promise3]);
// promise_all.then((value) => {
//   console.log(value);
// });



// Promise.allSetteled usr for find values but ye errors bhi print krta hai jo value reject hue hai use bhi
// let promise_all1 = Promise.allSettled([promise, promise1, promise2, promise3]);
// promise_all1.then((value) => {
//   console.log(value);
// });

// promise.race
// let promise_all = Promise.race([promise, promise1, promise2, promise3]);
// promise_all.then((value) => {
//   console.log(value);
// });


//Promise.Any
let promise_all = Promise.any([promise, promise1, promise2, promise3]);
promise_all.then((value) => {
  console.log(value);
});