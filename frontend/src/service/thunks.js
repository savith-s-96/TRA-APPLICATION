import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

const getTasks = async () => {
    const finalUrl = `${API_URL}/api/tasks`;
    const response = await axios.get(finalUrl, {
        headers: {
            "Content-Type": "application/json",
            "user-id": "12345",  
        },
    });
    return response.data;
};

const createTask = async (taskData) => {
    const finalUrl = `${API_URL}/api/tasks`;
    const response = await axios.post(finalUrl, taskData, {
        headers: {
            "Content-Type": "multipart/form-data",
            "user-id":"12345",   
        },
    });

    const data = response.data;

    // Return only task object for Redux
    return {
        ...data.task,
        documents: data.documents || []
    };
};

export default { getTasks, createTask };
