const jwt=require('jsonwebtoken')
const token=jwt.sign({name:"rajesh"},process.env.JWT_SECRET)
console.log(token)

const decoded=jwt.verify(token,process.env.JWT_SECRET)
const decoded1=jwt.decode(token)
console.log(decoded1)