const express=require('express');
const routers=require('./Routers/productRouter');
const cors=require('cors');
const app=express();
app.use(cors())
app.use(routers)
app.use((req,res)=>{
    res.send("<h1>404 error</h1>")
    res.end();
})
app.listen(3000,()=>{
    console.log("sever start")
})