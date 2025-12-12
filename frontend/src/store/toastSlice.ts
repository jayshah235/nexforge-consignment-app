import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

interface ToastState {
  message: string;
  status: boolean;
  visible: boolean;
}

const initialState: ToastState = {
  message: "",
  status: false,
  visible: false,
};

interface ShowToastPayload {
  message: string;
  status: boolean;
}

export const toastSlice = createSlice({
  name: "toast",
  initialState,
  reducers: {
    showToast: (state, action: PayloadAction<ShowToastPayload>) => {
      state.message = action.payload.message;
      state.status = action.payload.status;
      state.visible = true;
    },
    hideToast: (state) => {
      state.visible = false;
      state.message = "";
    },
  },
});

export const { showToast, hideToast } = toastSlice.actions;
export default toastSlice.reducer;
