// let promise = new Promise (function(resolve,reject){
//   console.log("Promise")
//   resolve(5615465)
// })

// console.log("My name is ganesh ");

// setTimeout(() => {
//   console.log("Hello Gannu");
// }, 2000);

// console.log("end ");
// console.log(promise)

let promise = new Promise((resolve, reject) => {
  console.log("Promise Is Loading");
  setTimeout(() => {
    console.log("I am a promise and am Successful");
    resolve("successful");
    // reject(new Error("I am an Error"))
  }, 5000);
});


let promise2 = new Promise((resolve, reject) => {
  console.log("Promise Is Loading");
  setTimeout(() => {
    console.log("I am a promise and am rejected");
    // resolve("successful")
    reject(new Error("I am an Error"));
  }, 5000);
});

console.log(promise,promise2);

// promise.then((result) => {
//   console.log(result);
// });

// promise2.catch((error)=> {
//   console.log("some error occured in p2")
// })
promise.then((result) => {
  console.log(result);
}
,(error) => {
  console.log(error)
});

promise2.catch((result) => {
  console.log(result);
}
,(error) => {
  console.log(error)
});

promise.finally(()=>{
  console.log("Finallay Complete")
})
promise2.finally(()=>{
  console.log("Finallay Error Complete")
})