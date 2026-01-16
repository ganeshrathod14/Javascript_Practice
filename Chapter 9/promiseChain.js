let p1 = new Promise((resolve, reject) => {
  setTimeout(() => {
    console.group("Hello I am ganesh ");
    resolve(10);
  }, 2000);
});

p1.then((value) => {
  console.log("value 1");
    let p2 = new Promise((resolve,reject) => {
        console.log("promise 5")
        resolve(213)
    })
    console.log(p2)
})
  .then((value) => {
    console.log("Value 2");
    return value * 2;
  })
  .then((value) => {
    console.log("value 3");
    return value * 3;
  })
  .then((value) => {
    console.log("value 4");
    return value * 4;
  });
