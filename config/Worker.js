const {Worker}=require('bullmq')
const worker1=new Worker('task-queue',async(job)=>{
    console.log("processing Job worker1:",job.name)
},
  {
    connection:{
        host:'localhost',
        port:6379
    }
  }
)
const worker2=new Worker('task-queue',async(job)=>{
    console.log("processing Job worker2:",job.name)
},
{
    connection:{
        host:'localhost',
        port:6379
    }
  }
)
module.exports=worker1