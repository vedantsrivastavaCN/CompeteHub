import axios from 'axios';
import { getquestions } from './PracticeQuestionApiCallSlice'; // ✅ Make sure the path is correct

// ✅ Thunk function for async API call
export const asyncGetQuestions = () => async (dispatch, getState) => {
  try {
    const response = await axios.get("https://raw.githubusercontent.com/vedantsrivastava42/DSA-practise/master/problems.json");
   
    // ✅ Dispatch synchronous action to store questions
    dispatch(getquestions(response.data));
  } catch (error) {
    console.error("❌ API fetch failed:", error.message);
  }
};
