const express=require('express')
const app=express()
app.post('/orders/order-service',(req,res)=>{
    console.log("order service is working")
    res.json({
        success:true
    })
})
app.get('/orders/order-service',(req,res)=>{
    console.log("order service is working")
    res.json({
        success:true
    })
})
app.listen(5001,()=>{
    console.log("Order service is running on port 5001 with")
})