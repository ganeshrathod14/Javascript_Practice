// SESSION STORAGE :- This is similar as local storage but local storage store his daya in multiple tags an tha data nver changes bu in session storage we can store data only in one tab and aur data can get auto delete when we refresh tahe page 

// sessionStorage.getItem("naem")
// sessionStorage.setItem("name" , "Ganesh")
// sessionStorage.clear()
// sessionStorage.key()
// sessionStorage.removeItem("name")

//Storage Event

// window.addEventListener("storage", (event) => {
//   console.log("Storage changed!");
//   console.log("Key:", event.key);
//   console.log("Old Value:", event.oldValue);
//   console.log("New Value:", event.newValue);
// });

window.onstorage = () => {
    alert("chanegd !!!")
}