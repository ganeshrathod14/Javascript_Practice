const createTodo =  async ( todo ) => {

    let options = {
    method : "POST",
    headers : {
        "content-type" :"application/json"
    },
    body : JSON.stringify(todo)
}

    let p = await fetch("https://jsonplaceholder.typicode.com/posts",options)
    let response = await p.json()
    return response
}

const mainfun = (async () => {
   let todo = {
        title : "Gannu",
        body : "Rathod ",
        userid : 11
    }
    let todor = await createTodo(todo)
    console.log(todor)
    console.log(typeof todor)

})

mainfun()

let options = {
    method : " POST ",
    Headers : {
        "content-type" : "application/json"
    },
    body : ({
        name : "Gannu",
        surname : "rathod",
        rollno : 71
    })
}

fetch("https://jsonplaceholder.typicode.com/comments")
.then((response) => {
   return response.json()

})
.then((value) => {
    console.log(value)
})

let data = async() => {

    try {
       let ganesh = await fetch("https://jsonplaceholder.typicode.com/comments")
       let data2 = await ganesh.json()
       console.log(data2)

    } catch (error) {
        console.log(error)
    }

}

data()

let option = {
  method: "POST",
  headers: {
    "content-type": "application/json",
  },
  body : JSON.stringify({
    name: " Gannu ",
    surname: " Rathod ",
    rollno: 71,
  }),
};

fetch("https://jsonplaceholder.typicode.com/comments", option)
  .then((gannu) => {
    return gannu.json();
  })
  .then((value) => {
    console.log(value);
  });

let server = async () => {
  let option = {
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify({
      name: "ganesh",
      surname: " Rathod ",
      rollno: 71,
    }),
  };

  let res = await fetch(
    "https://jsonplaceholder.typicode.com/comments",
    option
  );
  let data1 = await res.json();
  return data1;
};

let gettodo = async(id) => {
  let res = await fetch(`https://jsonplaceholder.typicode.com/comments/${id}`);
  let d1 = await res.json();
  return d1;
};

let fun = async () => {
  let todo = await server();
  console.log(todo);
  console.log( await gettodo(501));
};
fun();
