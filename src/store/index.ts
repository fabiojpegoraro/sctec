import { configureStore } from "@reduxjs/toolkit";
import authSlice from "./slices/authSlice";
import empreendimentosSlice from "./slices/empreendimentosSlice";

export const makeStore = () => {
  return configureStore({
    reducer: { auth: authSlice, empreendimentos: empreendimentosSlice },
  });
};

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
