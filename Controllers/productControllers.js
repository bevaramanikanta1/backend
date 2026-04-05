const array=[]
exports.getproduct=(req,res)=>{
    res.status(200).json("hello")
}
exports.getadd=(req,res)=>{
    const data=[{
        name:"mani",
        city:"hyd",  
    },
    {
name:"sai",
city:"vizag"
    }]
    res.status(200).json({ message:"hi ", data})
}
exports.postdetails=(req,res)=>{
    console.log(req.body)
    array.push(req.body)
    console.log(array)
    res.status(200).json({message:"ok this is print",array})
}