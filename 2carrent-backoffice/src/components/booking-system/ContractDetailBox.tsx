"use client";
import React, { useState } from "react";
import CustomInput from "./CustomInput";
import CustomButton from "./CustomButton";
import CustomButtonUpload from "./CustomButtonUpload";
import CustomRadio from "./CustomRadio";

interface ContractDetailBoxProps {
  item: ContractDataType;
  onClose?: () => void;
}
const ContractDetailBox: React.FC<ContractDetailBoxProps> = ({
  item,
  onClose = () => {},
}) => {
  const [Data, setData] = useState(null);
  const [UploadIDcardPath, setUploadIDcardPath] = useState(null);
  const [UploadDrivingLicensePath, setUploadDrivingLicense] = useState(null);
  const [UploadSignaturePath, setUploadSignaturePath] = useState(null);
  const [isFocusInput, setisFocusInput] = useState(false);
  const [IdCard, setIdCard] = useState("1-2345-67891-2-34");

  return (
    <div className="bg-white rounded-xl p-3 max-h-[90vh] max-w-[800px] drop-shadow-md flex flex-col gap-6">
    <div className="flex flex-row justify-between">
        <div className="text-sm font-semibold">Contract details</div>
        <img
          src="/icons/cancel.png"
          className="w-6 object-contain self-end cursor-pointer"
          onClick={() => {
            onClose();
          }}
        />
      </div>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-0">
        <div className="flex flex-row items-center gap-2.5">
          <img src="/icons/camera.png" className="w-5 object-contain" />
          <div className="text-xl font-semibold">
            TOYOTA XXX - ทะเบียน 123-456
          </div>
        </div>
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2.5 w-full sm:w-auto">
          <div className="flex flex-row gap-2.5 w-full sm:w-auto">
            <div className="flex-1 sm:flex-none">
              <CustomRadio text={"Thai Contract"} id={"2"} />
            </div>
            <div className="flex-1 sm:flex-none">
              <CustomRadio text={"English Contract"} id={"2"} />
            </div>
          </div>
          <div className="w-full sm:w-auto">
            <CustomButton text="Export" leftIconPath="/icons/file-export.png" />
          </div>
        </div>
      </div>
    <div className="flex flex-col gap-6 overflow-y-auto h-full">
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-0">
        <div className="flex flex-col gap-3 font-semibold text-sm md:pr-3 pb-6 md:pb-0 border-b md:border-b-0 md:border-r border-border">
          <p>Customer information</p>
          <div className="grid grid-cols-1 gap-x-3 gap-y-2.5">
            <CustomInput title="Customer name" value="ABC DFG" />
            <CustomInput title="Email" value="ABC@DFG.com" />
            <CustomInput title="Mobile number" value="+6600-000-0000" />
          </div>
          <p>Address</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-2.5">
            <CustomInput title="House Number" value="123" />
            <CustomInput title="Village / Moo" value="7" />
            <CustomInput title="Alley / Lane / Soi" value="Prachauthit 90" />
            <CustomInput title="Subdistrict" value="Thungkru" />
            <CustomInput title="District" value="Bangmod" />
            <CustomInput title="Province" value="Bangkok" />
          </div>
          <p>Identification Documents</p>
          <div>
            <div
              className="border-2 border-gray-282828/20 px-2.5 py-1.5 rounded-sm flex flex-col gap-1  duration-100 ease-in-out"
              style={{
                backgroundColor: isFocusInput ? "transparent" : "#F4F4F4",
                borderColor: "rgba(40, 40, 40,0.2)",
              }}
            >
              <div className="flex flex-row gap-2.5">
                <CustomRadio text={"Thai ID Card"} id={"3"} />
                <CustomRadio text={"Passport"} id={"3"} />
              </div>
              <input
                className="text-sm font-semibold ring-0 outline-0 w-full"
                value={IdCard}
                onFocus={() => {
                  setisFocusInput(true);
                }}
                onBlur={() => {
                  setisFocusInput(false);
                }}
                onChange={(e) => {
                  setIdCard(e.target.value);
                }}
                placeholder={""}
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-x-3 gap-y-2.5">
            {UploadIDcardPath ? (
              <div className="border-primary border-2 rounded-sm flex flex-row items-center justify-between px-1.5">
                <div className="text-ellipsis overflow-hidden flex-1">
                  {UploadIDcardPath[0].name}
                </div>
                <img
                  src="/icons/cancel.png"
                  className="w-6 object-contain cursor-pointer"
                  onClick={() => {
                    setUploadIDcardPath(null);
                  }}
                />
              </div>
            ) : null}
            <CustomButtonUpload
              text="Upload new file"
              leftIconPath="/icons/upload.png"
              onChangeFile={({ files }) => {
                setUploadIDcardPath(files);
              }}
              fontSize={"10px"}
              fontFamily="600"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-2.5">
            <CustomInput title="Driving License" value="12345678" />
            <CustomInput
              title="Expiry date"
              value="05 July 2025"
              rightIconPath={"/icons/calendar-outline-black.png"}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-2.5">
            {UploadDrivingLicensePath ? (
              <div className="border-primary border-2 rounded-sm flex flex-row items-center justify-between px-1.5">
                <div className="text-ellipsis overflow-hidden flex-1">
                  {UploadDrivingLicensePath[0].name}
                </div>
                <img
                  src="/icons/cancel.png"
                  className="w-6 object-contain cursor-pointer"
                  onClick={() => {
                    setUploadDrivingLicense(null);
                  }}
                />
              </div>
            ) : null}
            <CustomButtonUpload
              text="Upload Driving License"
              leftIconPath="/icons/upload.png"
              onChangeFile={({ files }) => {
                setUploadDrivingLicense(files);
              }}
              fontSize={"10px"}
              fontFamily="600"
            />
          </div>
          <div className="grid grid-cols-2 gap-x-3 gap-y-2.5">
            {UploadSignaturePath ? (
              <div className="border-primary border-2 rounded-sm flex flex-row  items-center justify-between px-1.5">
                <div className="text-ellipsis overflow-hidden flex-1">
                  {UploadSignaturePath[0].name}
                </div>
                <img
                  src="/icons/cancel.png"
                  className="w-6 object-contain cursor-pointer"
                  onClick={() => {
                    setUploadSignaturePath(null);
                  }}
                />
              </div>
            ) : null}
            <CustomButtonUpload
              text="Add Signature"
              leftIconPath="/icons/signature.png"
              onChangeFile={({ files }) => {
                setUploadSignaturePath(files);
              }}
              fontSize={"10px"}
              fontFamily="600"
            />
          </div>
        </div>
        <div className="flex flex-col gap-3 font-semibold text-sm pl-3">
          <p>Rental information</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-2.5">
            <CustomInput
              title="Pickup date"
              value="01 July 2025"
              rightIconPath={"/icons/calendar-outline-black.png"}
            />
            <CustomInput
              title="Return date"
              value="05 July 2025"
              rightIconPath={"/icons/calendar-outline-black.png"}
            />
            <CustomInput
              title="Pickup time"
              value="08:00"
              rightIconPath={"/icons/time-black.png"}
            />
            <CustomInput
              title="Return time"
              value="18:00"
              rightIconPath={"/icons/time-black.png"}
            />
            <CustomInput title="Pickup address" value="City delivery" />
            <CustomInput title="Return address" value="City delivery" />
            <div className="col-span-1 sm:col-span-2">
              <CustomInput title="Note" value="" />
            </div>
          </div>
          <p>Service Fee</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-2.5"></div>
          <div className="flex flex-row justify-between py-1">
            <p className="text-sm">Rental Duration (5 Days)</p>
            <p className="text-sm">5000 Bath</p>
          </div>
          <div className="flex flex-row justify-between py-1">
            <p className="text-sm">Delivery Fee</p>
            <p className="text-sm">0 Bath</p>
          </div>
          <div className="flex flex-row justify-between py-1">
            <p className="text-sm font-semibold">Total</p>
            <p className="text-sm font-semibold">5000 Bath</p>
          </div>
          <div className="flex flex-row justify-between py-1">
            <p className="text-sm">
              Deposit{" "}
              <span className="font-normal">(Pay upon vehicle pickup)</span>
            </p>
            <p className="text-sm">5000 Bath</p>
          </div>
        </div>
      </div>
      <div className="flex flex-col-reverse sm:flex-row gap-2 sm:gap-4 mt-4 px-4 sm:px-0 sm:mx-auto">
        <CustomButton
          fontWeight="600"
          text="Cancel"
          bgColor="white"
          textColor="var(--foreground)"
          borderColor="var(--border)"
          onClick={() => {
            onClose();
          }}
        />
        <CustomButton
          fontWeight="600"
          text="Save"
          bgColor="var(--blue)"
          borderColor="var(--blue)"
          onClick={() => {
            onClose();
          }}
        />
      </div>
    </div>
    </div>
  );
};
export default ContractDetailBox;
