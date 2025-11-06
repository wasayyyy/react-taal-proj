import { createSlice } from '@reduxjs/toolkit';
import toast from 'react-hot-toast';

const logsSlice = createSlice({
  name: 'logs',
  initialState: {   
    isError: false,
    message: '',   
  },
  reducers: {   
    addLogEntry: (state, action) => {
      state.isError = action.payload.isError;
      state.message = action.payload.message;

        // Optionally show toast notifications for log entries
        if (state.isError) {
            toast.error(state.message);
        } else {
            toast.success(state.message);
        }
    },
    clearLogEntries: (state) => {
        state.isError = false;
        state.message = '';
    },
  },
}); 

export const { addLogEntry, clearLogEntries } = logsSlice.actions;

export default logsSlice.reducer;   