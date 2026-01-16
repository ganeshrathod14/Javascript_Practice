// let key = prompt("Enter key You want to set");
// let value = prompt("Enter Value You want to set ");

// localStorage.setItem(key, value);

// console.log(`the value at ${key} is ${localStorage.getItem(key)}`);

// if (key == "red" || key == "Blue") {
//   localStorage.removeItem(key);
//   // localStorage.clear() // this can delete your all storage data you recently saved
// }
// if (key == 0) {
//   localStorage.clear();
// }

// console.log("the lenght of storage is ", localStorage.length);

// let index = localStorage.key(1);
// console.log(index);

let email = prompt("Enter Your Email");
let password = prompt("Enter Your Password");

let users = JSON.parse(localStorage.getItem("users")) || [];

console.log(users);

users.push({
  email: email,
  password: password,
});
localStorage.setItem("users", JSON.stringify(users));


console.log(users);


let storage = async() =>  {

    let option = {
        method : "POST",
        headers : {
            "content-type" : "application/json"
        },
        body : JSON.stringify({
            email : email,
            password : password
        })
    }
       let res = await fetch("https://jsonplaceholder.typicode.com/posts",option)
       let data1 = await res.json()
       return data1

}

let fun = async() => {
    let storage1 = await storage()
    return storage1
}

fun()
console.log(fun())
