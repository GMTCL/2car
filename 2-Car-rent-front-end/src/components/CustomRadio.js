import React from "react";

export default function CustomRadio({ text,id }) {
  return (
    <div className="flex flex-row gap-1.5 items-center font-semibold text-xs">
      <input type="radio" id={id} name={id} />
      <div>{text}</div>
    </div>
  );
}
