import React from "react";
import { useTranslation } from "react-i18next";

function PdfZoom(props) {
  const { t } = useTranslation();

  return (
    <span className="hidden md:flex flex-col gap-1 text-center md:w-[5%] mt-[43px] 2xl:mt-[63px]">
      <span
        className="cursor-pointer"
        onClick={() => props.clickOnZoomIn()}
        title={t("zoom-in")}
      >
        <i className="bg-[#fff] w-6 h-6 p-1 lg:w-8 lg:h-8 lg:p-2 rounded-md fa-solid fa-magnifying-glass-plus text-[#043353] 2xl:text-[25px]"></i>
      </span>
      {!props?.isDisableRotate && (
        <>
          <span
            className="cursor-pointer"
            onClick={() => props.handleRotationFun(90)}
            title={t("rotate-right")}
          >
            <i className="bg-[#fff] w-6 h-6 p-1 lg:w-8 lg:h-8 lg:p-2  rounded-md fa-solid fa-rotate-right text-[#043353] 2xl:text-[25px]"></i>
          </span>
          <span
            className="cursor-pointer"
            title={t("rotate-left")}
            onClick={() => props.handleRotationFun(-90)}
          >
            <i className="bg-[#fff] w-6 h-6 p-1 lg:w-8 lg:h-8 lg:p-2 rounded-md fa-solid fa-rotate-left text-[#043353] 2xl:text-[25px]"></i>
          </span>
        </>
      )}
      <span
        className=""
        onClick={() => props.clickOnZoomOut()}
        style={{
          cursor: props.zoomPercent > 0 ? "pointer" : "default"
        }}
        title={t("zoom-out")}
      >
        <i className="bg-[#fff] w-6 h-6 p-1 lg:w-8 lg:h-8 lg:p-2 fa-solid rounded-md fa-magnifying-glass-minus text-[#043353] 2xl:text-[25px]"></i>
      </span>
    </span>
  );
}

export default PdfZoom;
