// // let promise = new Promise ((resolve,reject) => {

// //         setTimeout(() => {
// //             resolve("Welcome to javascript")
// //         })

// // })
// // promise.then((value) => {
// //     alert(value)
// // })

// // gannu = (async() => {
// //     return 5
// // })
// // gannu().then((value) => {
// //     alert(value)
// // })

// weather = (async() => {

//     let mumbaiWeather = new Promise ((resolve,reject) => {
//         setTimeout(() => {
//             resolve("25 deg ")
//         },2000)
//     })

//     let dilhiWeather = new Promise ((resolve,reject) => {
//         setTimeout(() => {
//             resolve("25 deg ")
//         },2000)
//     })

//      let dilhiw = await dilhiWeather
//      let mumbaiw = await mumbaiWeather
//      return [dilhiw,mumbaiw]

// })

// console.log(" Welcome to weather forcast")
// let w = weather()
// console.log(w)

// try{
//     console.log(gafhsg)
// }
// catch(error){
//     console.log(error)
// }

//Q1//

// let loadscript = async (src) => {
//   return new Promise((resolve,reject) => {
//     script = document.createElement("script");
//     script.src = src;

//     script.onload = (() => {
//         resolve(src + " Script Loaded ")
//     })

//     document.head.append(script);
//   });
// };

// let a = loadscript("https://cdn.jsdelivr.net/npm/@popperjs/core@2.11.8/dist/umd/popper.min.js ")
// .then((value) => {
//     console.log(value)
// })

//Q2//
// let f  = async () => {
//     console.log(new Date)
//     let a = await loadscript("https://cdn.jsdelivr.net/npm/@popperjs/core@2.11.8/dist/umd/popper.min.js ")
//     console.log(a)
// }
// f()

//Q3//
// let gr = async() => {
//     return new Promise ((resolve,reject) => {

//     setTimeout(() => {
//         reject("the Error Occured")
//     },3000)

// })
// }

// let s = async() => {
//     try {
//         let C = await gr()
//      console.log(C) 
//     } catch (error) {
//         console.log("This Error Has been Handled")
//     }
   
// }
// s()

//Q4//

let p1 = async() => {
    return new Promise((resolve,reject) => {
        setTimeout(() => {
            resolve("value 1")
        },2000)
    })
}
let p2 = async() => {
    return new Promise((resolve,reject) => {
        setTimeout(() => {
            resolve("value 2")
        },4000)
    })
}
let p3 = async() => {
    return new Promise((resolve,reject) => {
        setTimeout(() => {
            resolve("value 3")
        },6000)
    })
}

let all = async() => {
    console.time("Run")
     let a1 = p1()
     let a2 = p2()
     let a3 = p3()
    let all2 = await Promise.all([a1,a2,a3])
    console.log(all2)
    console.timeEnd("Run")
}
all()



