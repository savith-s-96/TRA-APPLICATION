const db=require("../config/db")

const createTasksDocumentsTable=async()=>{
    const exists=await db.schema.hasTable('task_documents')
    if(!exists){
        await db.schema.createTable('task_documents',(table)=>{
           table.increments('doc_id').primary();
           table.integer('task_id').unsigned().references('task_id').inTable('tasks').onDelete('CASCADE');
           table.string('original_url');
           table.text('thumbnail_url');
           table.string('status',20).defaultTo('pending')
        })
        console.log('Task_documents table created')
    }
}

module.exports=createTasksDocumentsTable