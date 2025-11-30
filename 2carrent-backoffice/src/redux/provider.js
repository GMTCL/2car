"use client";

import { Provider } from "react-redux";
import { useRef } from "react";
import { makeStore } from "./store";

export function StoreProvider({ children }) {
  const storeRef = useRef(null); // ไม่ต้องมี <AppStore>
  if (!storeRef.current) {
    storeRef.current = makeStore();
  }
  return <Provider store={storeRef.current}>{children}</Provider>;
}