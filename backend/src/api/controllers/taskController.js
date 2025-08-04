const db=require('../../config/db')
const taskProcessQueue=require('../../queues/taskProcessQueue')
const imageUploadQueue=require('../../queues/imageUploadQueue')
const emailDispatchQueue=require('../../queues/emailDispatchQueue')
const path=require('path')

// ✅ Create Task Controller
const createTask = async (req, res) => {
  const { title, description, priority, processingType } = req.body;

  try {
    // 1️⃣ Insert Task
    const task = await db("tasks")
      .insert({
        title,
        description,
        priority,
        processing_type: processingType
      })
      .returning("*");

    const taskId = task[0].task_id;

    // 2️⃣ Add task processing and email notification jobs
    await taskProcessQueue.add("process", { taskId });
    await emailDispatchQueue.add("notify", { taskId, message: "Task created" });

    // 3️⃣ Handle file uploads
    if (req.files && req.files.length > 0) {
      for (let file of req.files) {
        // Normalize file path (works on Windows/Linux)
        const normalizedPath = path.resolve(file.path);

        // Insert into task_documents
        const [doc] = await db("task_documents")
          .insert({
            task_id: taskId,
            original_url: normalizedPath,
            status: "pending"
          })
          .returning("*");

        // Add image processing job with file path
        await imageUploadQueue.add("processImage", {
          taskId,
          docId: doc.doc_id,
          filePath: normalizedPath
        });
      }
    }

    // 4️⃣ Fetch all docs for response
    const documents = await db("task_documents").where("task_id", taskId);

    return res.status(201).json({
      success: true,
      message: "Task created successfully",
      task: task[0],
      documents
    });

  } catch (err) {
    console.error("❌ Error creating task:", err);
    return res.status(500).json({ success: false, message: err.message });
  }
};


// get task
const getTasks=async(_,res)=>{
    try{
   const tasks = await db("tasks as t")
  .leftJoin("task_documents as td", "t.task_id", "td.task_id")
  .select(
    "t.task_id",
    "t.title",
    "t.description",
    "t.priority",
    "t.processing_type",
    "t.status",
    db.raw(
      `COALESCE(json_agg(td.*) FILTER (WHERE td.doc_id IS NOT NULL),'[]') as documents`
    )
  )
  .groupBy("t.task_id");
    res.status(200).json(tasks)
    }catch(err){
     res.status(404).json({message:err.message}) 
    }
}

// status change
const statusChange=async(req,res)=>{
    const {id}=req.params
    const {status}=req.body
    try{
      await db('tasks').where({task_id:Number(id)}).update({status:status})
      await emailDispatchQueue.add('notify',{taskId:id,message:`Task status changed to ${status}`})
      res.status(200).json({ message: 'Status updated' });
    }catch(err){
      res.status(404).json({ message: err.message });
    }
}

// upload images
const uploadImages=async(req,res)=>{
    const {id}=req.params
    try{
        for(const file of req.files){
            const doc=await db('task_documents').insert({task_id:Number(id),original_url:file.path}).returning("*")
            await imageUploadQueue.add('processImage',{docId:doc[0].doc_id,filePath:file.path})
        }
        res.status(200).json({message:"Image uploaded and queued"})
    }catch(err){
        res.status(404).json({message:err.message})
    }
}


// get status of queue
const getStatusOfQueue=async(req,res)=>{
     const {name}=req.params
     try{
        const queue={taskProcessQueue,imageUploadQueue,emailDispatchQueue}[`${name}Queue`]
        if(!queue) throw new Error("Queue not found")
        const metrics={
         waiting:await queue.getWaitingCount(),
         active:await queue.getActiveCount(),
         failed:await queue.getFailedCount(),
         completed:await queue.getCompletedCount()
        }
        res.status(200).json(metrics)
     }catch(err){
        res.status(404).json({message:err.message})
     }
}

module.exports={createTask,getTasks,statusChange,getStatusOfQueue,uploadImages}