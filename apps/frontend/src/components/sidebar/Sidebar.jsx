// import React, { useState, useEffect } from "react";
// import Menu from "./Menu";
// import Submenu from "./SubMenu";
// import SocialMedia from "./SocialMedia";
// import dp from "../../assets/images/dp.png";
// import sidebarList from "../../json/menuJson";
// import { useNavigate } from "react-router-dom";
// import { isEnableSubscription } from "../../constant/const";

// const Sidebar = ({ isOpen, closeSidebar }) => {
//   const navigate = useNavigate();
//   const [menuList, setmenuList] = useState([]);
//   const [submenuOpen, setSubmenuOpen] = useState(false);
//   const username = localStorage.getItem("username");
//   const image = localStorage.getItem("profileImg") || dp;
//   const tenantname = localStorage.getItem("Extand_Class")
//     ? JSON.parse(localStorage.getItem("Extand_Class"))?.[0]?.Company
//     : "";

//   useEffect(() => {
//     // if (localStorage.getItem("accesstoken")) {
//     //   menuItem();
//     // }
//   }, []);

//   const menuItem = async () => {
//     try {
//       if (localStorage.getItem("defaultmenuid")) {
//         const Extand_Class = localStorage.getItem("Extand_Class");
//         const extClass = Extand_Class && JSON.parse(Extand_Class);
//         // console.log("extClass ", extClass);
//         let userRole = "contracts_User";
//         if (extClass && extClass.length > 0) {
//           userRole = extClass[0].UserRole;
//         }
//         if (
//           userRole === "contracts_Admin" ||
//           userRole === "contracts_OrgAdmin"
//         ) {
//           const newSidebarList = sidebarList.map((item) => {
//             if (item.title === "Settings") {
//               // Make a shallow copy of the item
//               const newItem = { ...item };
//               if (isEnableSubscription) {
//                 newItem.children = [
//                   ...newItem.children,
//                   {
//                     icon: "fa fa-building-memo",
//                     title: "Teams",
//                     target: "_self",
//                     pageType: "",
//                     description: "",
//                     objectId: "teams"
//                   },
//                   {
//                     icon: "fa fa-users fa-fw",
//                     title: "Users",
//                     target: "_self",
//                     pageType: "",
//                     description: "",
//                     objectId: "users"
//                   }
//                 ];
//               } else {
//                 const arr = newItem.children.slice(0, 1);
//                 newItem.children = [
//                   ...arr,
//                   {
//                     icon: "fa fa-users fa-fw",
//                     title: "Users",
//                     target: "_self",
//                     pageType: "",
//                     description: "",
//                     objectId: "users"
//                   }
//                 ];
//               }
//               return newItem;
//             }
//             return item;
//           });
//           setmenuList(newSidebarList);
//         } else {
//           if (!isEnableSubscription) {
//             const newSidebarList = sidebarList.map((item) => {
//               if (item.title === "Settings") {
//                 // Make a shallow copy of the item
//                 const newItem = { ...item };
//                 const arr = newItem.children.slice(0, 1);
//                 newItem.children = arr;
//                 return newItem;
//               }
//               return item;
//             });
//             setmenuList(newSidebarList);
//           } else {
//             setmenuList(sidebarList);
//           }
//         }
//       }
//     } catch (e) {
//       console.error("Problem", e);
//     }
//   };

//   const toggleSubmenu = (title) => {
//     setSubmenuOpen({ [title]: !submenuOpen[title] });
//   };

//   const handleMenuItem = () => {
//     closeSidebar();
//     setSubmenuOpen({});
//   };
//   const handleProfile = () => {
//     navigate("/profile");
//   };
//   return (
//     <aside
//       className={`absolute lg:relative bg-base-100 h-screen overflow-y-auto transition-all z-[500] shadow-lg hide-scrollbar
//      ${isOpen ? "w-full md:w-[300px]" : "w-0"}`}
//     >
//       <div className="flex px-2 py-3 gap-2 items-center shadow-md">
//         <div
//           onClick={() => handleProfile()}
//           className="w-[75px] h-[75px] rounded-full ring-[2px] ring-offset-2 ring-gray-400 overflow-hidden cursor-pointer"
//         >
//           <img
//             className="w-full h-full object-contain"
//             src={image}
//             alt="Profile"
//           />
//         </div>
//         <div>
//           <p
//             onClick={handleProfile}
//             className="text-[14px] font-bold text-base-content cursor-pointer"
//           >
//             {username}
//           </p>
//           <p
//             onClick={handleProfile}
//             className={`cursor-pointer text-[12px] text-base-content ${
//               tenantname ? "mt-2" : ""
//             }`}
//           >
//             {tenantname}
//           </p>
//         </div>
//       </div>
//       <nav
//         className="op-menu op-menu-sm"
//         aria-label="accrepro Sidebar Navigation"
//       >
//         <ul
//           className="text-sm"
//           role="menubar"
//           aria-label="accrepro Sidebar Navigation"
//         >
//           {menuList.map((item) =>
//             !item.children ? (
//               <Menu
//                 key={item.title}
//                 item={item}
//                 isOpen={isOpen}
//                 closeSidebar={handleMenuItem}
//               />
//             ) : (
//               <Submenu
//                 key={item.title}
//                 item={item}
//                 closeSidebar={closeSidebar}
//                 toggleSubmenu={toggleSubmenu}
//                 submenuOpen={submenuOpen}
//               />
//             )
//           )}
//         </ul>
//       </nav>
//       <footer className="mt-4 flex justify-center items-center text-[25px] text-base-content gap-3">
//         <SocialMedia />
//       </footer>
//     </aside>
//   );
// };

// export default Sidebar;

// import React, { useState } from "react";
// import Submenu from "./SubMenu";
// import SocialMedia from "./SocialMedia";
// import dp from "../../assets/images/dp.png";
// import sidebarList from "../../json/menuJson";
// import { useNavigate } from "react-router-dom";

// const Sidebar = ({ isOpen, closeSidebar }) => {
//   const navigate = useNavigate();
//   const [submenuOpen, setSubmenuOpen] = useState({});
//   const username = localStorage.getItem("username");
//   const image = localStorage.getItem("profileImg") || dp;
//   const tenantname = localStorage.getItem("Extand_Class")
//     ? JSON.parse(localStorage.getItem("Extand_Class"))?.[0]?.Company
//     : "";

//   const toggleSubmenu = (title) => {
//     setSubmenuOpen((prev) => ({ ...prev, [title]: !prev[title] }));
//   };

//   const handleMenuItem = (item) => {
//     if (item?.pageType && item?.objectId) {
//       navigate(`/${item.pageType}/${item?.objectId}`);
//     }else if (item?.pageType){
//       navigate(`/${item.pageType}`);
//     }
//     closeSidebar();
//     setSubmenuOpen({});
//   };

//   const handleProfile = () => {
//     navigate("/profile");
//   };

//   return (
//     <aside
//   className={`absolute lg:relative bg-gray-100 text-gray-800 h-screen overflow-y-auto transition-all z-[500] shadow-lg hide-scrollbar
//     ${isOpen ? "w-full md:w-[300px]" : "w-0"}`}
// >
//   <div className="flex px-4 py-4 gap-4 items-center shadow-md bg-white">
//     <div
//       // onClick={handleProfile}
//       className="w-[75px] h-[75px] rounded-full ring-2 ring-offset-2 ring-gray-300 overflow-hidden cursor-pointer"
//     >
//       <img
//         className="w-full h-full object-cover"
//         src={image}
//         alt="Profile"
//       />
//     </div>
//     <div>
//       <p
//         // onClick={handleProfile}
//         className="text-sm font-bold text-gray-800 cursor-pointer"
//       >
//         {username}
//       </p>
//       {tenantname && (
//         <p
//           // onClick={handleProfile}
//           className="cursor-pointer text-xs text-gray-600 mt-2"
//         >
//           {tenantname}
//         </p>
//       )}
//     </div>
//   </div>
//   <nav className="mt-4">
//     <ul className="text-sm">
//       {sidebarList.map((item) =>
//         !item.children ? (
//           <li
//             key={item.objectId}
//             className="px-2 py-2 flex items-center cursor-pointer hover:bg-gray-200 transition-all"
//             onClick={() => handleMenuItem(item)}
//           >
//             <i className={`${item.icon} mr-2`} />
//             {item.title}
//           </li>
//         ) : (
//           <li key={item.objectId}>
//             <div
//               className="px-2 py-2 flex items-center font-semibold cursor-pointer hover:bg-gray-200 transition-all"
//               onClick={() => toggleSubmenu(item.title)}
//             >
//               <i className={`${item.icon} mr-2`} />
//               {item.title}
//             </div>
//             {submenuOpen[item.title] && (
//               <ul className="ml-4 border-l-2 border-gray-300">
//                 {item.children.map((subItem) => (
//                   <li
//                     key={subItem.objectId}
//                     className="py-2 flex items-center cursor-pointer hover:bg-gray-100 transition-all"
//                     onClick={() => handleMenuItem(subItem)}
//                   >
//                     <i className={`${subItem.icon} mr-2`} />
//                     {subItem.title}
//                   </li>
//                 ))}
//               </ul>
//             )}
//           </li>
//         )
//       )}
//     </ul>
//   </nav>
//   {/* <footer className="mt-4 flex justify-center items-center text-2xl text-gray-700 gap-4 bg-white py-4 border-t">
//     <SocialMedia />
//   </footer> */}
// </aside>

//   );
// };

// export default Sidebar;


import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import sidebarList from "../../json/menuJson";
import dp from "../../assets/images/dp.png";

const Sidebar = ({ isOpen, closeSidebar }) => {
  const navigate = useNavigate();
  const location = useLocation(); // Get current route path
  const [submenuOpen, setSubmenuOpen] = useState({});
  const username = localStorage.getItem("username");
  const image = localStorage.getItem("profileImg") || dp;
  const tenantname = localStorage.getItem("Extand_Class")
    ? JSON.parse(localStorage.getItem("Extand_Class"))?.[0]?.Company
    : "";

  const toggleSubmenu = (title) => {
    setSubmenuOpen((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  const handleMenuItem = (item) => {
    const path = item?.pageType && item?.objectId ? `/${item.pageType}/${item.objectId}` : `/${item.pageType}`;
    navigate(path);
    closeSidebar();
    setSubmenuOpen({});
  };

  return (
    <aside className={`absolute lg:relative bg-gray-100 text-gray-800 h-screen overflow-y-auto transition-all z-[500] shadow-lg hide-scrollbar ${isOpen ? "w-full md:w-[300px]" : "w-0"}`}>
      <div className="flex px-4 py-4 gap-4 items-center shadow-md bg-white">
        <div className="w-[75px] h-[75px] rounded-full ring-2 ring-offset-2 ring-[#043353] overflow-hidden cursor-pointer">
          <img className="w-full h-full object-cover" src={image} alt="Profile" />
        </div>
        <div>
          <p className="text-sm font-bold text-[#043353] cursor-pointer">{username}</p>
          {tenantname && <p className="cursor-pointer text-xs text-[#043353] mt-2">{tenantname}</p>}
        </div>
      </div>
      <nav className="mt-4">
        <ul className="text-sm p-0">
          {sidebarList.map((item) => {
            const path = item?.pageType && item?.objectId ? `/${item.pageType}/${item.objectId}` : `/${item.pageType}`;
            const isActive = location.pathname === path; // Check if menu item is active

            return !item.children ? (
              <li
                key={item.objectId}
                className={`px-4 py-2.5 flex items-center cursor-pointer transition-all ${isActive ? "bg-[#043353] text-white font-bold" : "hover:bg-gray-200"}`}
                onClick={() => handleMenuItem(item)}
              >
                <i className={`${item.icon} mr-2`} />
                {item.title}
              </li>
            ) : (
              <li key={item.objectId}>
                <div className="px-4 py-2.5 flex items-center font-semibold cursor-pointer hover:bg-gray-200 transition-all" onClick={() => toggleSubmenu(item.title)}>
                  <i className={`${item.icon} mr-2`} />
                  {item.title}
                </div>
                {submenuOpen[item.title] && (
                  <ul className="ml-4 border-l-2 border-gray-300">
                    {item.children.map((subItem) => {
                      const subPath = subItem?.pageType && subItem?.objectId ? `/${subItem.pageType}/${subItem.objectId}` : `/${subItem.pageType}`;
                      const isSubActive = location.pathname === subPath;
                      return (
                        <li
                          key={subItem.objectId}
                          className={`py-2 flex items-center cursor-pointer transition-all ${isSubActive ? "bg-[#043353] text-white font-bold" : "hover:bg-gray-100"}`}
                          onClick={() => handleMenuItem(subItem)}
                        >
                          <i className={`${subItem.icon} mr-2`} />
                          {subItem.title}
                        </li>
                      );
                    })}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;

