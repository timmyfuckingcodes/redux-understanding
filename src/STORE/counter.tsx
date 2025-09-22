import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "./store";

export interface Counter{
    value :number
}

const InitialCounter:Counter ={
    value :0
}

const CounterSlice = createSlice({
    name:"counter",
    initialState:InitialCounter,
    reducers:{
     increment: (state)=>{
   state.value++
     },
     decrement: (state)=>{
     state.value--
     },
   incrementByAmount : (state,action: PayloadAction<number>) =>{
       state.value =action.payload
   },
    }
})
export const {increment,decrement,incrementByAmount}= CounterSlice.actions

export const selectCount = (state:RootState) => state.counter.value
export const selectCounterState = (state: RootState): Counter => state.counter;


export default CounterSlice.reducer;