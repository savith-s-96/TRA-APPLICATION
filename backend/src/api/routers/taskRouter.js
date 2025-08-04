const express=require('express')
const upload = require('../../utils/fileUpload')
const { createTask, uploadImages, getTasks, statusChange, getStatusOfQueue } = require('../controllers/taskController')
const router=express.Router()

router.post('/tasks',upload.array('images'),createTask)
router.get('/tasks',getTasks)
router.post('/tasks/:id/upload',upload.array('images'),uploadImages)
router.patch('/tasks/:id/status',statusChange)
router.get('/queues/:name/metrics',getStatusOfQueue)

module.exports=router 