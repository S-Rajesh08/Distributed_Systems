const express=require('express')
const app=express()
app.post('/emails/email-service',(req,res)=>{
    console.log("email service is working")
    res.json({
        success:true
    })                                                        
})
app.get('/emails/email-service',(req,res)=>{
    console.log("email service is working")
    res.json({
        success:true
    })                                                        
})
app.listen(5002,()=>{
    console.log("Email service is running on port 5002")
})