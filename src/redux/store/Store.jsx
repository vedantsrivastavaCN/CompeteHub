import { configureStore } from '@reduxjs/toolkit';
import authorizationReducer from '../authorization slices/AuthorizationSlice';
import PracticeQuestionApiCallReducer from '../practice slice/PracticeQuestionApiCallSlice';  // ✔️ fixed spelling

export const store = configureStore({
  reducer: {
    authorization: authorizationReducer,
    question: PracticeQuestionApiCallReducer 
  },
});
