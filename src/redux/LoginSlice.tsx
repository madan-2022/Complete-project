import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  nationalId: '',
  intro: false,
};

const loginSlice = createSlice({
  name: 'login',
  initialState,
  reducers: {
    setNationaId: (state, action) => {
      state.nationalId = action.payload;
    },
    setIntro: (state, action) => {
      state.intro = action.payload;
    },
  },
});

export const { setNationaId, setIntro } = loginSlice.actions;
export default loginSlice.reducer;
