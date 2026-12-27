const express=require('express')
const app=express()
app.use(express.json())
require('dotenv').config()
const {client,ClientConnect}=require('./config/redis')
const queue=require('./config/Queue')
const worker=require('./config/Worker')
const samplefunction=()=>{ 
    console.log("To check the understanding about branching")
}
ClientConnect();
queue.add('Notification',{
    user:101,
    msg:"Sample work"
})
queue.add('Notification2',{
    user:101,
    msg:"Sample work"
})
const redisfunction=async()=>{
    await client.set('username','rajesh')
const name=await client.get('username')
console.log(name)
}
redisfunction()
app.listen(5000,()=>{
    console.log("Server Running at 5000")
})