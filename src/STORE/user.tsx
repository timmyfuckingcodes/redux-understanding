import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "./store";

interface User {
    name:string
    age:number
    email:string
    isVerified: boolean
}

const initialState :User = {
name: "",
age:0,
email: "",
isVerified: false
}
export type  BaseUser = Omit<User,"isVerified">
const UserSlice = createSlice({
    name: "user",
    initialState,
    reducers:{
        update: (state,action: PayloadAction<BaseUser> )=>{
             state.name = action.payload.name
        },
        verify: (state) =>{
    state.isVerified = true
        }
    }
})


export const { update,verify} = UserSlice.actions
export const selectUserState = (state: RootState) => state.user;

export default UserSlice.reducer;