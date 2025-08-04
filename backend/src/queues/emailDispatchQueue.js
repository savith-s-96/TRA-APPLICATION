const {Queue}=require("bullmq")
const {connection}=require('../config/redis')
const emailQueue=new Queue('emailDispatch',{connection})

module.exports=emailQueue