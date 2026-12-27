const rateLimit=require("express-rate-limit")
const {RedisStore}=require('rate-limit-redis')
const {client}=require('./redis')
const limiter=rateLimit({
    windowMS:60*1000,
    limit:100,
    message:{
        message:"Too many requests"
    },
    store:new RedisStore({
        sendCommand:(...args)=>client.sendCommand(args)
    })
})
module.exports=limiter