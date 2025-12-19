import {configureStore} from "@reduxjs/toolkit";

import UserDetail from "../features/UserDetailSlice";
export const store = configureStore({
    reducer:{
        app:UserDetail,
    },
});