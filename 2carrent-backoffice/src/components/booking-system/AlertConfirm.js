"use client";
import React from "react";
import { motion } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import { getAlertRedux, hideAlertRedux } from "@/redux/alert";
import CustomButton from "./CustomButton";

export default function AlertConfirm({}) {
  const alertDetail = useSelector(getAlertRedux);
  const dispatch = useDispatch();
  return alertDetail.show ? (
    <motion.div
      className="bg-black/50 fixed z-[100000] h-screen w-screen p-5 top-0 left-0 flex flex-col justify-center items-center "
      initial={{
        opacity: 0,
      }}
      animate={{
        opacity: 1,
      }}
    >
      <motion.div
        className="bg-white p-3 rounded-2xl drop-shadow-md text-center flex flex-col gap-5"
        initial={{
          marginTop: 100,
        }}
        animate={{
          marginTop: 0,
        }}
      >
        <img
          src="/icons/cancel.png"
          className="w-6 object-contain self-end"
          onClick={() => {
            dispatch(hideAlertRedux());
          }}
        />
        <p className="font-semibold text-2xl">{alertDetail.title}</p>
        <p className="text-base">{alertDetail.detail}</p>
        <div className="flex flex-row items-center justify-center">
          <CustomButton
            text="Cancel"
            bgColor="white"
            borderColor="white"
            textColor="var(--gray)"
            fontSize={16}
            paddingHorizaltal={30}
            onClick={() => {
              dispatch(hideAlertRedux());
            }}
          />
          <CustomButton
            text={alertDetail.confirmText ?? "Confirm"}
            bgColor={alertDetail.confirmColor}
            borderColor={alertDetail.confirmColor}
            fontSize={16}
            paddingHorizaltal={30}
            onClick={() => {
              if (alertDetail.confirmFunction != null) {
                alertDetail.confirmFunction();
              }
              dispatch(hideAlertRedux());
            }}
          />
        </div>
      </motion.div>
    </motion.div>
  ) : null;
}
