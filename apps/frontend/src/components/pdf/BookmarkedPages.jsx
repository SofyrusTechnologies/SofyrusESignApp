import React, { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Document, Page } from "react-pdf";
import { useSelector } from "react-redux";

function BookmarkedPages({
  signPdfUrl,
  allPages,
  setAllPages,
  setPageNumber,
  setSignBtnPosition,
  pageNumber,
  signerPos,
  signerObjectId,
  containerWH,
  pdfRotateBase64,
}) {
  const { t } = useTranslation();
  const [signPageNumber, setSignPageNumber] = useState([]);
  const [bookmarkColor, setBookmarkColor] = useState("");
  //set all number of pages after load pdf
  function onDocumentLoad({ numPages }) {
    setAllPages(numPages);
    //check if signerPos array exist then save page number exist in signerPos array to show bookmark icon
    if (signerPos) {
      const checkUser = signerPos.filter(
        (data) => data.signerObjId === signerObjectId
      );
      setBookmarkColor(checkUser[0]?.blockColor);
      let pageNumberArr = [];
      if (checkUser?.length > 0) {
        checkUser[0]?.placeHolder?.map((data) => {
          pageNumberArr.push(data?.pageNumber);
        });

        setSignPageNumber(pageNumberArr);
      }
    }
  }
  const pageContainer = useRef();
  const isHeader = useSelector((state) => state.showHeader);
  const [pageWidth, setPageWidth] = useState("");

  useEffect(() => {
    const updateSize = () => {
      if (pageContainer.current) {
        setPageWidth(pageContainer.current.offsetWidth);
      }
    };

    // Use setTimeout to wait for the transition to complete
    const timer = setTimeout(updateSize, 100); // match the transition duration

    return () => clearTimeout(timer);
  }, [isHeader, pageContainer, containerWH]);
  //'function `addSignatureBookmark` is used to display the page where the user's signature is located.
  const addSignatureBookmark = (index) => {
    const ispageNumber = signPageNumber.includes(index + 1);
    return (
      ispageNumber && (
        <div className="absolute z-20 top-[1px] -right-[13px] -translate-x-1/2 -translate-y-1/2">
          <i
            style={{ color: bookmarkColor || "red" }}
            className="fa-solid fa-bookmark"
          ></i>
        </div>
      )
    );
  };
  const pdfDataBase64 = `data:application/pdf;base64,${pdfRotateBase64}`;
  const bookmarkedPages = Array.from(new Array(allPages), (el, index) => index + 1).filter(page => signPageNumber.includes(page));

  return (
    <div ref={pageContainer} className="w-full bg-base-100 ">
      <div className="mx-2 pr-2 pt-2 pb-1 text-[15px] text-base-content font-semibold border-b-[1px] border-base-300">
        {"Sign on these pages"}
      </div>
      <div
        className="flex  items-center m-2 overflow-x-auto hide-scrollbar"
      >
        <Document
          loading={t("loading-doc")}
          onLoadSuccess={onDocumentLoad}
          file={(pdfRotateBase64 && pdfDataBase64) || signPdfUrl}
          className={'abcd'}
        >
          {bookmarkedPages.map((p, index) => (
            <div
              key={index}
              className={`${
                pageNumber === p ? "border-[red]" : "border-[#878787]"
              } border-2 m-[10px]  flex-col justify-center items-center relative `}
              onClick={() => {
                setPageNumber(p);
                if (setSignBtnPosition) {
                  setSignBtnPosition([]);
                }
              }}
            >
              {signerPos && addSignatureBookmark(p - 1)}

              <Page
                key={`page_${p}`}
                pageNumber={p}
                width={pageWidth ? (pageWidth - 60) / 4 : 150}
                scale={1}
                renderAnnotationLayer={false}
                renderTextLayer={false}
  
              />
              </div>
          ))}
        </Document>
      </div>
    </div>
  );
}

export default BookmarkedPages;