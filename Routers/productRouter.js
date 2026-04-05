const express=require('express');
const { getproduct, getadd, postdetails } = require('../Controllers/productControllers');
const routers=express.Router();
routers.get("/product",getproduct)
routers.get("/add",getadd);
routers.post('/details',postdetails)
module.exports=routers