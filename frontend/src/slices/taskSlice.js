import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import taskService from "../service/thunks";

export const fetchTasks = createAsyncThunk("tasks/fetchTasks", async (_, thunkAPI) => {
  try {
    return await taskService.getTasks();
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data || error.message);
  }
});

export const newTask = createAsyncThunk("tasks/createTask", async (taskData, thunkAPI) => {
  try {
    return await taskService.createTask(taskData);
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data || error.message);
  }
});

const initialState = {
  tasks: [],
  loading: false,
  error: null,
};

const taskSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    updateTask: (state, action) => {
      const { taskId, status } = action.payload;
      const index = state.tasks.findIndex((t) => t.task_id === taskId);
      if (index !== -1) {
        state.tasks[index].status = status;
      } else {
        state.tasks.unshift({ task_id: taskId, status });
      }
    },
    updateDocumentThumbnail: (state, action) => {
      const { taskId, docId, thumbnail_url } = action.payload;
      const taskIndex = state.tasks.findIndex((t) => t.task_id === taskId);
      if (taskIndex !== -1) {
        const docIndex = state.tasks[taskIndex].documents.findIndex((d) => d.doc_id === docId);
        if (docIndex !== -1) {
          state.tasks[taskIndex].documents[docIndex].thumbnail_url = thumbnail_url;
          state.tasks[taskIndex].documents[docIndex].status = "completed";
        }
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.loading = false;
        state.tasks = action.payload || [];
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(newTask.pending, (state) => {
        state.loading = true;
      })
      .addCase(newTask.fulfilled, (state, action) => {
        state.loading = false;
        const newTask = {
          ...action.payload,
          documents: action.payload.documents || [],
        };
        const index = state.tasks.findIndex((t) => t.task_id === newTask.task_id);
        if (index !== -1) {
          state.tasks[index] = { ...state.tasks[index], ...newTask };
        } else {
          state.tasks.unshift(newTask);
        }
      })
      .addCase(newTask.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { updateTask, updateDocumentThumbnail } = taskSlice.actions;
export default taskSlice.reducer;
