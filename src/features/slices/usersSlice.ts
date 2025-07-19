
import { createSlice, PayloadAction } from '@reduxjs/toolkit';


type User = {
    id: number;
    name: string;
    email: string;
};

interface UserState {   
    users: User[];
    loading: boolean;
    error: string | null;
}
const initialState: UserState = {
    users: [],
    loading: false,
    error: null,
};  


const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    fetchUsersStart(state) {
      state.loading = true;
      state.error = null;
    },
    fetchUsersSuccess(state, action: PayloadAction<User[]>) {
      state.users = action.payload;
      state.loading = false;
    },
    fetchUsersFailure(state, action: PayloadAction<string>) {
      state.loading = false;
      state.error = action.payload;
    },
    fetchUsersAsync() {
        // This is a placeholder for the saga to handle fetching users
        // The actual implementation will be in the saga file
        // This function can be used to trigger the saga from components
        // It does not need to do anything here as the saga will handle the logic
    }
  },
});


export const { fetchUsersStart, fetchUsersSuccess, fetchUsersFailure, fetchUsersAsync } = usersSlice.actions;
export default usersSlice.reducer;


