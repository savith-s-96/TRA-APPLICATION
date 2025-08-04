const {Queue}=require("bullmq")
const {connection}=require('../config/redis')
const imageQueue=new Queue('imageProcess',{connection})

module.exports=imageQueue