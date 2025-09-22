import { configureStore } from "@reduxjs/toolkit";
import  CounterSlice  from "./counter";
import userSlice from "./user" 
const store = configureStore({
    reducer: {
        counter: CounterSlice,
        user: userSlice
    }
})


export default store;
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
