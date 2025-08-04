import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTasks, updateTask, updateDocumentThumbnail } from "../slices/taskSlice";
import socket from "../config/socket";
import TaskItem from "./TaskItem";

const TaskList = () => {
  const dispatch = useDispatch();
  const { tasks, loading } = useSelector((state) => state.tasks);

  useEffect(() => {
    dispatch(fetchTasks());

    socket.on("taskUpdated", (task) => {
      dispatch(updateTask(task));
    });

    socket.on("imageProcessed", (data) => {
      dispatch(updateDocumentThumbnail(data));
    });

    return () => {
      socket.off("taskUpdated");
      socket.off("imageProcessed");
    };
  }, [dispatch]);

  if (loading) return <p>Loading tasks...</p>;

  return (
    <div>
      {Array.isArray(tasks) && tasks.length > 0 ? (
        tasks.map((task) => (
          <TaskItem key={task.task_id} task={task} />
        ))
      ) : (
        <p>No tasks found</p>
      )}
    </div>
  );
};

export default TaskList;
