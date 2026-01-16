let a = [ " Initializing Hack Tools ","</br>",
    " Conecting To Device ","</br>",
    " Connecting To Whatsapp ","</br>",
    "Connecting To Instagram ","</br>",
    "Connecting To Server 1 ","</br>",
    "Connection Failed ...... Retrying" ,"</br>",
    "Connecting To Server 2 ","</br>",
    " Connected Successfully ....","</br>",
    "Serching... Username ig","</br>",
    "Username _devil_aman_","</br>",
    "Trying To Bruit Force ","</br>",
    "trying Passwords... Wait....","</br>",
    "match Not Found ","</br>",
    "trying Passwords... Wait....","</br>",
    "match Not Found ","</br>",
    "trying Passwords... WAit....","</br>",
    "match Not Found ","</br>",
    "trying Passwords... Wait....","</br>",
    "match Not Found ","</br>",
    "trying Passwords... Wait....","</br>",
    "match Not Found ","</br>",
    "match Found ","</br>",
    "Accesing Account ","</br>",
    "Account Acess Succefully ...."
]

const sleep = (second) => {
    return new Promise((resolve,reject) => {
        setTimeout(() => {
            resolve(true),second * 2000
        },2000)
    })

}

const hack = async(message) => {
    await sleep(2000)
    // console.log(message)
    text.innerHTML = text.innerHTML + message + "</br>"
   
}

(async () => {
    for(let i=0;i<a.length;i++)
    {
       await hack(a[i])
    }
})()