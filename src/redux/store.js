import { configureStore } from '@reduxjs/toolkit';
import authReducer from './features/authSlice';
import logsReducer from './features/logs';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    log: logsReducer,
  },
});