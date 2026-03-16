import { createStore, applyMiddleware, combineReducers } from 'redux';
import * as thunk from 'redux-thunk';
import { persistStore, persistReducer } from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';

import authReducer from './authSlice';
import usersReducer from './usersSlice';
import settingsReducer from './settingsSlice';

const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  whitelist: ['auth', 'users', 'settings'],
};

const rootReducer = combineReducers({
  auth: authReducer,
  users: usersReducer,
  settings: settingsReducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);
const store = createStore(persistedReducer, applyMiddleware(thunk.thunk));
export const persistor = persistStore(store);
export default store;
