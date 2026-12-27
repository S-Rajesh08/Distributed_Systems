const redis=require('redis')
const client=redis.createClient({
    url:'redis://localhost:6379'
});
client.on('error',(err)=>{
    console.log("Error",err);
});
async function ClientConnect(){
    await client.connect();
    console.log("Redis Connected Successfuy")
}
module.exports={client,ClientConnect};