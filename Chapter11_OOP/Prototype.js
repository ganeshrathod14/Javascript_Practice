let a = {
  name2: "ganesh",
  Age2: 22,
  city: "mumbai",
};

console.log(a);

let p = {
    run : () => {
        alert("code run")
    }
}

// console.log(p)
// p.run()

p.__proto__ = {
    name : "Gannu",
    age : 23
}

// console.log(p.name)

a.__proto__ = p
a.run()

console.log(a.age)
console.log(a.name)
