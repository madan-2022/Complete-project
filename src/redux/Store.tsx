import { configureStore, combineReducers } from '@reduxjs/toolkit';
import themeReducer from '../redux/ThemeSlice';
import loginSlice from './LoginSlice';

import registrationReducer from '../screens/unAuth/registrationFlow/registrationSlice';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { persistStore, persistReducer } from 'redux-persist';
import createLoanSlice from '../screens/auth/LoanApplicationFlow/createLoanSlice';
// Redux Persist Configuration
const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
};

// Combine all reducers
const rootReducer = combineReducers({
  theme: themeReducer,
  registration: registrationReducer,
  loginSlice: loginSlice,
  createLoan: createLoanSlice,
});

// Apply persistReducer to the rootReducer
// const persistedReducer = persistReducer(persistConfig, rootReducer);

// Configure store with persisted reducer
export const store = configureStore({
  reducer: rootReducer,
});

// Configure persistor
export const persistor = persistStore(store);

// Types for state and dispatch
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
