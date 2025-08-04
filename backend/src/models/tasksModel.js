const db=require("../config/db")

const createTasksTable=async()=>{
    const exists=await db.schema.hasTable('tasks')
    if(!exists){
        await db.schema.createTable('tasks',(table)=>{
           table.increments('task_id').primary();
           table.string('title',255);
           table.text('description');
           table.string('priority',20);
           table.string('processing_type',20);
           table.string('status',20).defaultTo('pending');
           table.timestamp('created_at').defaultTo(db.fn.now());
        })
        console.log('Tasks table created')
    }
}

module.exports=createTasksTable