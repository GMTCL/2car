"use client"; //this is a client side component
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
const initialState: AlertReduxDataType = {
  title: "",
  detail: "",
  confirmText: null,
  confirmColor:null,
  confirmFunction: null, // ให้เป็น undefined หรือ null หากเป็น Optional
  show: false,
};

export const AlertReduxSlice = createSlice({
  name: "AlertRedux",
  initialState,
  reducers: {
    showAlertRedux: (state, action: PayloadAction<AlertReduxDataType>) => {
      return (state = {
        ...state,
        ...action.payload,
        show:true
      });
    },
    hideAlertRedux: () => initialState,
  },
});
export const { showAlertRedux, hideAlertRedux } = AlertReduxSlice.actions;

export const getAlertRedux = (state: { AlertRedux: AlertReduxDataType }) => state.AlertRedux;

export default AlertReduxSlice.reducer;
