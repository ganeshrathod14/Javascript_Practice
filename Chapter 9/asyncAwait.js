// weather = async () => {

// let mumbaiWeather = new Promise ((resolve,reject) => {
//     setTimeout(() => {
//         resolve("23 deg")
//     },2000)
// })

// let dilhiWeather = new Promise ((resolve,reject) => {
//     setTimeout(() => {
//         resolve("54 deg")
//     },5000)
// })

//     // mumbaiWeather.then(alert)
//     // dilhiWeather.then(alert)
    
//     // let promiseall = Promise.allSettled([dilhiWeather,mumbaiWeather])
//     // promiseall.then((value) => {
//     //     console.log(value)
//     // })

//     console.log("facching delhi Weather Please wait....")
//     let dilhiW = await dilhiWeather
//     console.log("fached delhi Weather" ,dilhiW)
//     console.log("facching mumbai Weather Please wait....")
//     let mumbaiw = await mumbaiWeather
//     console.log("fached mumbai Weather ",mumbaiw)

//     return [dilhiW,mumbaiw]

    


// }

// const gannu = async () => {
//     console.log("hey i am ganesh rathod")
// } 

// const main1 = async () => {

//     console.log("Weather Room")
//     let a = await weather()
//     let b = await gannu()

// }

// main1()

gannu = async (() => {
    return 5
})
gannu.then((value) => {
    alert(value)
})
