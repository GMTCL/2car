import React from "react";

export default function PaginationButton({
  nowPage = 1,
  AllPage = 1,
  onChange = () => {},
}) {
  return (
    <div className="flex flex-row border-2 border-primary rounded-sm select-none">
      <div
        className={
          "flex justify-center p-2.5 " +
          (nowPage <= 1 ? "cursor-not-allowed opacity-20" : "cursor-pointer")
        }
        onClick={()=>{
          if(nowPage>1){
            onChange(nowPage-1)
          }
        }}
      >
        <img
          src="/icons/arrow-next.png"
          className="w-5 object-contain rotate-180"
        />
      </div>
      <div className="flex justify-center items-center font-bold text-primary border-x-2 border-primary px-4">
        {nowPage}
      </div>
      <div
        className={
          "flex justify-center p-2.5 " +
          (nowPage < AllPage
            ? "cursor-pointer"
            : "cursor-not-allowed opacity-20")
        }
        onClick={()=>{
          if(nowPage < AllPage){
            onChange(nowPage+1)
          }
        }}
      >
        <img src="/icons/arrow-next.png" className="w-5 object-contain" />
      </div>
    </div>
  );
}
