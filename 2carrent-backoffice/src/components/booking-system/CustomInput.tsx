"use client";
import { Property } from "csstype";
import React, { useState } from "react";

interface CustomInputProps {
  title?: string;
  value?: string | number | readonly string[];
  rightIconPath?: string;
  backgroundColor?: Property.BackgroundColor | undefined;
  borderColor?: Property.BorderColor | undefined;
  placeholder?: string;
  disabled?: boolean;
  inputColor?: Property.BorderColor | undefined;
  inputTextSize?: Property.FontSize<string | number>;
}
const CustomInput: React.FC<CustomInputProps> = ({
  title,
  value,
  rightIconPath,
  backgroundColor = "#F4F4F4",
  borderColor = "rgba(40, 40, 40,0.2)",
  placeholder,
  disabled = false,
  inputColor,
  inputTextSize = 12,
}) => {
  const [isFocusInput, setisFocusInput] = useState(false);
  return (
    <div
      className="border-2 border-gray-282828/20 px-2.5 py-1.5 rounded-sm flex flex-row gap-1 items-center duration-100 ease-in-out
    "
      style={{
        backgroundColor: isFocusInput ? "transparent" : backgroundColor,
        borderColor: borderColor,
      }}
    >
      <div className="flex-1 flex flex-col gap-1.5">
        {title ? (
          <div className="text-[10px] font-semibold text-gray-282828/60">
            {title}
          </div>
        ) : null}
        <input
          className="text-sm font-semibold ring-0 outline-0 w-full"
          value={value}
          onFocus={() => {
            setisFocusInput(true);
          }}
          onBlur={() => {
            setisFocusInput(false);
          }}
          onChange={(e) => {}}
          disabled={disabled}
          placeholder={placeholder}
          style={{
            color: inputColor,
            fontSize: inputTextSize,
          }}
        />
      </div>
      {rightIconPath ? (
        <img className="w-5 object-contain" src={rightIconPath} />
      ) : null}
    </div>
  );
};
export default CustomInput;
