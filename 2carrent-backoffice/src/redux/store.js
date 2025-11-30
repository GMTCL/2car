import { configureStore } from "@reduxjs/toolkit";
import AlertReducer from "./alert";

export const makeStore = () => {
  return configureStore({
    reducer: {
      AlertRedux: AlertReducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: false,
      }),
  });
};
