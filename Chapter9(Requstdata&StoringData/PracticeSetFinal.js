// let url = "https://jsonplaceholder.typicode.com/photos";

// let cardContainer = document.getElementById("cardContainer");
// let ihtml = "";

// fetch(url)
//   .then((response) => response.json())
//   .then((photos) => {
//     console.log(photos);

//     for (let item of photos.slice(0, 10)) { 
//       ihtml += `
//         <div class="card m-2" >
//           <img src="https://www.21kschool.com/in/wp-content/uploads/sites/4/2023/11/15-Facts-About-Coding-Every-Kid-Should-Know.png" class="card-img-top" alt="photo">
//           <div class="card-body">
//             <h5 class="card-title">${item.title}</h5>
//             <a id="a" href="${item.url}" target="_blank" class="btn btn-primary">
//               View Image
//             </a>
//           </div>
//         </div>
//       `;
//     }

//     cardContainer.innerHTML = ihtml;
//   });

let n = localStorage.getItem("note")
  alert("Your note is : " + n)
  console.log(n)

  let a = prompt("enter Your note")
  if(a)
  {
      localStorage.setItem("note",a)

  }

  let c = confirm("Do You Want To delete Your Note ")
  if(c)
  {
        localStorage.removeItem("note")
        alert("Note Deleted Successfully")
  }

  