const {Queue}=require("bullmq")
const {connection}=require('../config/redis')
const taskQueue=new Queue('taskProcess',{connection})

module.exports=taskQueue