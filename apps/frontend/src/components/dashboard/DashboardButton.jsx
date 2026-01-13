// import React from "react";
// import { useNavigate } from "react-router-dom";
// import { openInNewTab } from "../../constant/Utils";
// import { useTranslation } from "react-i18next";

// const DashboardButton = (props) => {
//   const navigate = useNavigate();
//   const { t } = useTranslation();

//   function openReport() {
//     if (props.Data && props.Data.Redirect_type) {
//       const Redirect_type = props.Data.Redirect_type;
//       const id = props.Data.Redirect_id;
//       if (Redirect_type === "Form") {
//         navigate(`/form/${id}`);
//       } else if (Redirect_type === "Report") {
//         navigate(`/report/${id}`);
//       } else if (Redirect_type === "Url") {
//         openInNewTab(id);
//       }
//     }
//   }
//   return (
//     // Instead of here we are supposed to navigate to open report through the button on sidebar
    
//     <>
//     <div
//       onClick={() => openReport()}
//       className={`${
//         props.Data && props.Data.Redirect_type
//           ? "cursor-pointer"
//           : "cursor-default"
//       } w-full shadow-md px-3 py-2 bg-base-100 flex items-center justify-center border border-gray-400 border-2 rounded-md`}
//     >
//       <div className="flex flex-col items-center justify-center h-40">
//         {/* <span className="rounded-full bg-base-content bg-opacity-20 w-[60px] h-[60px] self-start flex justify-center items-center">
//           <i
//             className={`${
//               props.Icon ? props.Icon : "fa fa-info"
//             } text-[25px] lg:text-[30px]`}
//           ></i>
//         </span> */}
//         <div className="text-lg text-base-content text-center mb-2"> 
//           {t(`sidebar.${props.Label}`)}
//         </div>
//         <button className="px-4 py-2 bg-blue-500 text-white rounded-sm">
//           Add
//         </button>
//       </div>
//     </div>
//      {/* <div class="w-[600px] h-[70px] border border-black"></div> */}
//     </>
//   );
// };

// export default DashboardButton;
import React from "react";
import { useNavigate } from "react-router-dom";
import { openInNewTab } from "../../constant/Utils";
import { useTranslation } from "react-i18next";

const DashboardButton = (props) => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  function openReport() {
    if (props.Data && props.Data.Redirect_type) {
      const Redirect_type = props.Data.Redirect_type;
      const id = props.Data.Redirect_id;
      if (Redirect_type === "Form") {
        navigate(`/form/${id}`);
      } else if (Redirect_type === "Report") {
        navigate(`/report/${id}`);
      } else if (Redirect_type === "Url") {
        openInNewTab(id);
      }
    }
  }
  return (
    <div
      onClick={() => openReport()}
      className={`${
        props.Data && props.Data.Redirect_type
          ? "cursor-pointer"
          : "cursor-default"
      } w-full shadow-xl border-gray border px-3 py-2 op-card bg-[#538077]`}
    >
      <div className="flex flex-row items-center">
        <span className="rounded-full bg-white bg-opacity-20 w-[60px] h-[60px] self-start flex justify-center items-center">
          <i
            className={`${
              props.Icon ? props.Icon : "fa-light fa-info text-white"
            } text-[25px] lg:text-[30px]`}
          ></i>
        </span>
        <div className=" text-lg ml-3 text-base-content text-white">
          {t(`sidebar.${props.Label}`)}
        </div>
      </div>
    </div>
  );
};

export default DashboardButton;