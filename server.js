const data = new Promise((resolve,reject)=>{
    const a = false;
    if(a){
        resolve("promise resloved")
    }else{
        reject("promise rejected")
    }
})
data.then(()=>{
    console.log("success")
}).catch((err)=>{
    console.log(err)
})