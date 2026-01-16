let p1 = new Promise((resolve, reject) => {
  alert("the promise is not resolved");

  setTimeout(() => {
    resolve(1);
  }, 2000);
});
p1.then(() => {
  console.log("huerrya");
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("done");
    }, 5000);
  });
})
  .then((value) => {
    console.log(value);
  })
  .then(() => {
    console.log("The Promise has been resolved");
  });
