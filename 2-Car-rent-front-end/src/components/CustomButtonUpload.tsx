"use client";
import { Property } from "csstype";
import Image from "next/image";
import React, { useRef } from "react";

interface CustomButtonUploadProps {
  text: string;
  onChangeFile?: ({files}) => void;
  textColor?: Property.Color | undefined;
  bgColor?: Property.BackgroundColor | undefined;
  borderColor?: Property.BorderColor | undefined;
  borderRadius?: Property.BorderRadius | undefined;
  borderWidth?: Property.BorderWidth | undefined;
  width?: Property.Width | undefined;
  fontWeight?: Property.FontWeight | undefined;
  fontSize?: Property.FontSize | undefined;
  fontFamily?: Property.FontFamily | undefined;
  leftIconPath?: string;
  leftIconSize?:
    | Property.Width<string | number>
    | Property.Height<string | number>;
  rightIconPath?: string;
  rightIconSize?:
    | Property.Width<string | number>
    | Property.Height<string | number>;
  paddingVertical?:
    | Property.PaddingLeft<string | number>
    | Property.PaddingRight<string | number>;
  paddingHorizaltal?:
    | Property.PaddingTop<string | number>
    | Property.PaddingBottom<string | number>;
}
const CustomButtonUpload: React.FC<CustomButtonUploadProps> = ({
  text = "text",
  onChangeFile = () => {},
  textColor = "white",
  bgColor = "var(--primary)",
  borderColor = "var(--primary)",
  borderRadius = 4,
  borderWidth = 2,
  width,
  fontWeight = "400",
  fontSize = 12,
  fontFamily = "var(--font-notosans-thai)",
  leftIconPath,
  leftIconSize = 20,
  rightIconPath,
  rightIconSize = 20,
  paddingVertical = 10,
  paddingHorizaltal = 10,
}) => {
  const fileRef = useRef(null);
  return (
    <div
      style={{
        fontFamily: fontFamily,
        fontWeight: fontWeight,
        fontSize: fontSize,
        color: textColor,
        backgroundColor: bgColor,
        borderWidth: borderWidth,
        borderColor: borderColor,
        borderStyle: "solid",
        width: width,
        borderRadius: borderRadius,
        paddingTop: paddingVertical,
        paddingBottom: paddingVertical,
        paddingLeft: paddingHorizaltal,
        paddingRight: paddingHorizaltal,
      }}
      onClick={() => {
        fileRef.current.click();
      }}
      className={`flex flex-row gap-[10px] items-center cursor-pointer active:opacity-50 select-none `}
    >
      {leftIconPath ? (
        <img
          alt="Icon"
          src={leftIconPath}
          style={{
            width: leftIconSize,
            height: leftIconSize,
          }}
          className="object-contain"
        />
      ) : null}
      <p className="text-center flex-1">{text}</p>
      {rightIconPath ? (
        <img
          alt="Icon"
          src={rightIconPath}
          style={{
            width: rightIconSize,
            height: rightIconSize,
          }}
          className="object-contain"
        />
      ) : null}
      <input
        ref={fileRef}
        type="file"
        onChange={(e) => {
          if (e.target.files) {
            onChangeFile({files:e.target.files});
          }
        }}
        className="hidden"
      />
    </div>
  );
};
export default CustomButtonUpload;
