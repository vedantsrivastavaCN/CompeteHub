// src/practice slice/PracticeQuestionApiCallSlice.jsx
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  questions: []
};

const PracticeQuestionApiCallSlice = createSlice({
  name: 'question',
  initialState,
  reducers: {
    getquestions: (state, action) => {
      state.questions = action.payload;
    },
  },
});

export const { getquestions } = PracticeQuestionApiCallSlice.actions;
export default PracticeQuestionApiCallSlice.reducer;
