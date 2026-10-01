import { createSlice } from "@reduxjs/toolkit";
import { actions } from "@/api/client";

export interface AuthState {
	token: string;
	isAuthenticated: boolean;
}

const initialState: AuthState = {
	token: "",
	isAuthenticated: false,
};

export const AuthState = createSlice({
	name: "Authorization",
	initialState,
	reducers: {},
	extraReducers: (builder) => {
		builder.addCase(actions.login.fulfilled, (state, action) => {
            state.token = action.payload.token
        });
	},
});

// export const {  } = counterSlice.actions;
export default AuthState.reducer;
