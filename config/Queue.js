const {Queue}=require('bullmq')
const taskqueue=new Queue('task-queue',{
    connection:{
        host:'localhost',
        port:6379
    }
});
module.exports=taskqueue