import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { newTask } from "../slices/taskSlice";
import {
  TextField,
  Button,
  MenuItem,
  Box,
  Typography,
  ListItem,
  IconButton
} from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import DeleteIcon from "@mui/icons-material/Delete";

const TaskForm = () => {
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "Low",
    processingType: "CPU",
  });
  const [files, setFiles] = useState([]);

  // ✅ Handle File Selection
  const handleFileChange = (event) => {
    setFiles(Array.from(event.target.files));
  };

  // ✅ Remove Selected File
  const handleRemoveFile = (index) => {
    setFiles((prevFiles) => prevFiles.filter((_, i) => i !== index));
  };

  // ✅ Handle Form Submit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      alert("Title is required");
      return;
    }
    const data = new FormData();
    Object.entries(formData).forEach(([key, value]) => data.append(key, value));
    for (let file of files) data.append("images", file);

    dispatch(newTask(data))
      .unwrap()
      .then(() => {
        setFormData({ title: "", description: "", priority: "Low", processingType: "CPU" });
        setFiles([]);
      })
      .catch((err) => {
        console.error("Task creation failed:", err);
      });
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px", width: "100%" }}>
      {/* Title */}
      <TextField
        label="Title"
        fullWidth
        margin="normal"
        value={formData.title}
        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
        required
      />

      {/* Description */}
      <TextField
        label="Description"
        fullWidth
        margin="normal"
        multiline
        rows={2}
        value={formData.description}
        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
      />

      {/* Priority */}
      <TextField
        select
        label="Priority"
        fullWidth
        margin="normal"
        value={formData.priority}
        onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
      >
        <MenuItem value="">Select Priority</MenuItem>
        <MenuItem value="Low">Low</MenuItem>
        <MenuItem value="Medium">Medium</MenuItem>
        <MenuItem value="High">High</MenuItem>
      </TextField>

      {/* Processing Type */}
      <TextField
        select
        label="Processing Type"
        fullWidth
        margin="normal"
        value={formData.processingType}
        onChange={(e) => setFormData({ ...formData, processingType: e.target.value })}
      >
        <MenuItem value="">Select Processing Type</MenuItem>
        <MenuItem value="CPU">CPU</MenuItem>
        <MenuItem value="IO">IO</MenuItem>
      </TextField>

      {/* File Upload */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 2,
          backgroundColor: "#fff",
          padding: "10px",
          borderRadius: "4px",
          border: "1px solid #ccc",
          cursor: "pointer",
          mt: 2,
          '&:hover': { backgroundColor: "#f5f5f5" }
        }}
        onClick={() => document.getElementById("fileInput").click()}
      >
        <CloudUploadIcon color="primary" />
        <Typography color="textSecondary">Upload Images</Typography>
        <input
          id="fileInput"
          type="file"
          multiple
          style={{ display: "none" }}
          onChange={handleFileChange}
        />
      </Box>

      {/* ✅ Show Uploaded Files in Grid */}
      {files.length > 0 && (
        <Box
          sx={{
            mt: 2,
            display: "grid",
            gridTemplateColumns: files.length === 1 
              ? "1fr" 
              : files.length === 2 
              ? "1fr 1fr" 
              : `repeat(${files.length}, 150px)`,
            gap: 1,
            overflowX: files.length > 2 ? "auto" : "hidden",
            padding: "5px",
            border: "1px dashed #ccc",
            borderRadius: "4px",
            whiteSpace: "nowrap"
          }}
        >
          {files.map((file, index) => (
            <Box
              key={index}
              sx={{
                position: "relative",
                border: "1px solid #ddd",
                padding: "5px",
                borderRadius: "4px",
                textAlign: "center",
                minWidth: files.length > 2 ? "150px" : "auto",
              }}
            >
              <Typography
                variant="body2"
                sx={{ fontSize: "12px", wordBreak: "break-word" }}
              >
                {file.name}
              </Typography>
              <Typography variant="caption">
                ({(file.size / 1024).toFixed(1)} KB)
              </Typography>
              <IconButton
                color="error"
                size="small"
                sx={{ position: "absolute", top: 0, right: 0 }}
                onClick={() => handleRemoveFile(index)}
              >
                <DeleteIcon fontSize="small" />
              </IconButton>
            </Box>
          ))}
        </Box>
      )}

      <Box display="flex" justifyContent="center">
        <Button type="submit" variant="contained" sx={{ mt: 2 }}>
          Create Task
        </Button>
      </Box>
    </form>
  );
};

export default TaskForm;
