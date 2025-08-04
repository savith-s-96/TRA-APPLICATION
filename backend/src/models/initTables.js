const tasksTable=require('./tasksModel')
const tasksDocumentsTable=require('./tasksDocumentsModel')
const emailJobsTable=require('./emailJobs')


const initTables=async()=>{
    await tasksTable()
    await tasksDocumentsTable()
    await emailJobsTable()
}

module.exports=initTables