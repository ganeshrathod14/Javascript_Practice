let p = fetch("http://goweather.xyz/weather/india ")
p.then((response) => {
    console.log(response.status)
    console.log(response.ok)
    console.log(response.headers)
    // console.log(response.text())
    return response.json()
}).then((response) => {
    console.log(response)
}).catch((err) => {
    console.log(err)
})