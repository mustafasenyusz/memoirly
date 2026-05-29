import dailyReducer from "@/store/dailySlice";
import userReducer from "@/store/userSlice";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { persistReducer, persistStore } from "redux-persist";

const rootReducer=combineReducers({
    user:userReducer,
    daily:dailyReducer
}) 
const persistConfig={
    key:"root",
    storage:AsyncStorage
}
export const persistedReducer=persistReducer(persistConfig,rootReducer)
export const store=configureStore({
    reducer:persistedReducer,
    middleware:(getDefaultMiddleware)=>
        getDefaultMiddleware({
            serializableCheck:false
        })
})
export const persistor=persistStore(store)
export type RootState=ReturnType<typeof store.getState>
export type AppDispatch=typeof store.dispatch