import {createSlice} from '@reduxjs/toolkit';
import { ColorConstants, NightThemeColorConstants } from '../constants/ColorConstants';

const initialState = {
  theme: NightThemeColorConstants, // Default theme
};

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    setTheme: (state, action) => {
      state.theme = action.payload;
    },
  },
});

export const {setTheme} = themeSlice.actions;
export default themeSlice.reducer;
