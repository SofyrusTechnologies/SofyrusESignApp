import axios from "axios";
import Parse from "parse";
import { appInfo } from "./constant/appinfo";
import { useDispatch } from "react-redux";
import { isEnableSubscription } from "./constant/const";
import { useNavigate, useNavigation } from "react-router-dom";
import { showTenant } from "./redux/reducers/ShowTenant";
import { fetchSubscription } from "./constant/Utils";



 const clearStorage = async () => {
    try {
      await Parse.User.logOut();
    } catch (err) {
      console.log("Err while logging out", err);
    }
    let baseUrl = localStorage.getItem("baseUrl");
    let appid = localStorage.getItem("parseAppId");
    let applogo = localStorage.getItem("appLogo");
    let defaultmenuid = localStorage.getItem("defaultmenuid");
    let PageLanding = localStorage.getItem("PageLanding");
    let userSettings = localStorage.getItem("userSettings");

    localStorage.clear();
   // saveLanguageInLocal(i18n);
    localStorage.setItem("baseUrl", baseUrl);
    localStorage.setItem("parseAppId", appid);
    localStorage.setItem("appLogo", applogo);
    localStorage.setItem("defaultmenuid", defaultmenuid);
    localStorage.setItem("PageLanding", PageLanding);
    localStorage.setItem("userSettings", userSettings);
    localStorage.setItem("baseUrl", baseUrl);
    localStorage.setItem("parseAppId", appid);
  };
// export const generalSignUpService = (data) => {
//    // event.preventDefault();
    
     
       
//        // setState({ loading: true });
//         const userDetails = {
//           name: "name",
//           email: data?.email,
//           phone: "1234567890",
//           company: "company",
//           jobTitle: "jobTitle"
//         };
//         localStorage.setItem("userDetails", JSON.stringify(userDetails));
//         try {
//           //event.preventDefault();
//           var user = new Parse.User();
//           user.set("name", "name");
//           user.set("email", data?.email);
//           user.set("password", "demo@12");
//           user.set("phone", "1234567890");
//           user.set("username", data?.user_name);
//           let res = user.save();
//           res
//             .then(async (r) => {
//               if (r) {
//                 let roleData = appInfo.settings;
//                 if (roleData && roleData.length > 0) {
//                   const params = {
//                     userDetails: {
//                       jobTitle: "jobTitle",
//                       company: "company",
//                       name: "name",
//                       email: data?.email,
//                       phone: "1234567890",
//                       role: appInfo.defaultRole
//                     }
//                   };
//                   try {
//                     const usersignup = await Parse.Cloud.run(
//                       "usersignup",
//                       params
//                     );
//                     if (usersignup) {
//                       const param = new URLSearchParams(location.search);
//                       const isFreeplan =
//                         param?.get("subscription") === "freeplan";
//                       if (isFreeplan) {
//                         await handleFreePlan(r.id);
//                       }
//                       handleNavigation(r.getSessionToken(), isFreeplan);
//                     }
//                   } catch (err) {
//                     alert(err.message);
//                     //setState({ loading: false });
//                   }
//                 }
//               }
//             })
//             .catch(async (err) => {
//               if (err.code === 202) {
//                 const params = { email: data.email };
//                 const res = await Parse.Cloud.run("getUserDetails", params);
//                 // console.log("Res ", res);
//                 if (res) {
//                   alert("user-already-exist-name");
//                   //setState({ loading: false });
//                 } else {
//                   // console.log("state.email ", email);
//                   try {
//                     await Parse.User.requestPasswordReset(data.email).then(
//                       async function (res1) {
//                         if (res1.data === undefined) {
//                           alert("verification-code-sent");
//                         }
//                       }
//                     );
//                   } catch (err) {
//                     console.log(err);
//                   }
//                   //setState({ loading: false });
//                 }
//               } else {
//                 generalLoginService(data?.email,"demo@12")
//                 //alert(err.message);
//                 //setState({ loading: false });
//               }
//             });
//         } catch (error) {
//           console.log("err ", error);
//         }
      
   
//   };

export const generalSignUpService = async (data) => {
  clearStorage();
  const userDetails = {
    name: "name",
    email: data?.email,
    phone: "1234567890",
    company: "company",
    jobTitle: "jobTitle"
    
  };

  localStorage.setItem("userDetails", JSON.stringify(userDetails));

  try {
    var user = new Parse.User();
    user.set("name", data?.user_name);
    user.set("email", data?.email);
    user.set("password", "AccrePro@12");
    user.set("phone", "1234567890");
    user.set("username", data?.email);
    user.set("roleId",data?.roleId)
    user.set("OrganizationId",data?.organization_id)
    // Await user save to ensure execution order
    const r = await user.save();
    if (r) {
      let roleData = appInfo.settings;
      if (roleData && roleData.length > 0) {
        const params = {
          userDetails: {
            jobTitle: "jobTitle",
            company: "company",
            name: "name",
            email: data?.email,
            phone: "1234567890",
            role: appInfo.defaultRole,
            username: data?.email
            //password: "AccrePro@12"
          }
        };
        try {
          const usersignup = await Parse.Cloud.run("usersignup", params);
          if (usersignup) {
            const param = new URLSearchParams(location.search);
            const isFreeplan = param?.get("subscription") === "freeplan";

            if (isFreeplan) {
              await handleFreePlan(r.id);
            }
            await generalLoginService(data?.email, "AccrePro@12");
            //handleNavigation(r.getSessionToken(), isFreeplan);
          }
        } catch (err) {
          //alert(err.message);
          await generalLoginService(data?.email, "AccrePro@12");
        }
      }
    }
  } catch (err) {
    if (err.code === 202) {
      try {
        const params = { email: data.email };
        const res = await Parse.Cloud.run("getUserDetails", params);
        if (res) {
          await generalLoginService(data?.email, "AccrePro@12");
          // alert("user-already-exist-name");
        } else {
          try {
            await generalLoginService(data?.email, "AccrePro@12");
            // await Parse.User.requestPasswordReset(data.email);
            // alert("verification-code-sent");
          } catch (err) {
            console.log(err);
          }
        }
      } catch (error) {
        console.log(error);
      }
    } else {
      await generalLoginService(data?.email, "AccrePro@12");
    }
  }
};
//  const generalSignUpService = (data) => {
//    // event.preventDefault();
    
     
//         const userDetails = {
//           name: "name",
//           email: data.email,
//           phone: "1234567890",
//           company: "company",
//           jobTitle: "jobTitle"
//         };
//         localStorage.setItem("userDetails", JSON.stringify(userDetails));
        
//         try {
//           event.preventDefault();
//           var user = new Parse.User();
//           user.set("name", "name");
//           user.set("email", data?.email);
//           user.set("password", "AccrePro@12");
//           user.set("phone", "1234567890");
//           user.set("username", data?.email);
//           let res =  user.save();
//           res
//             .then(async (r) => {
//               if (r) {
//                 let roleData = appInfo.settings;
//                 if (roleData && roleData.length > 0) {
//                   const params = {
//                     userDetails: {
//                       jobTitle: "jobTitle",
//                       company: "company",
//                       name: "name",
//                       email: data?.email,
//                       phone: "1234567890",
//                       role: appInfo.defaultRole
//                     }
//                   };
//                   try {
//                     const usersignup = await Parse.Cloud.run(
//                       "usersignup",
//                       params
//                     );
//                     if (usersignup) {
//                       const param = new URLSearchParams(location.search);
//                       const isFreeplan =
//                         param?.get("subscription") === "freeplan";
//                       if (isFreeplan) {
//                         await handleFreePlan(r.id);
//                       }
//                       handleNavigation(r.getSessionToken(), isFreeplan);
//                     }
//                   } catch (err) {
//                     alert(err.message);
//                     //setState({ loading: false });
//                   }
//                 }
//               }
//             })
//             .catch(async (err) => {
//               if (err.code === 202) {
//                 const params = { email: data?.email };
//                 const res = await Parse.Cloud.run("getUserDetails", params);
//                 // console.log("Res ", res);
//                 if (res) {
//                   alert(("user-already-exist-name"));
//                   //setState({ loading: false });
//                 } else {
//                   // console.log("state.email ", email);
//                   try {
//                     await Parse.User.requestPasswordReset(data?.email).then(
//                       async function (res1) {
//                         if (res1.data === undefined) {
//                           //alert(t("verification-code-sent"));
//                         }
//                       }
//                     );
//                   } catch (err) {
//                     console.log(err);
//                   }
//                   //setState({ loading: false });
//                 }
//               } else {
//                 alert(err.message);
//                 //setState({ loading: false });
//               }
//             });
//         } catch (error) {
//           console.log("err ", error);
//         }

   
//   };
 
const handleNavigation = async (sessionToken, isFreeplan = false) => {
    //const dispatch = useDispatch();
    const baseUrl = localStorage.getItem("baseUrl");
    const parseAppId = localStorage.getItem("parseAppId");
    const res = await axios.get(baseUrl + "users/me", {
      headers: {
        "X-Parse-Session-Token": sessionToken,
        "X-Parse-Application-Id": parseAppId
      }
    });
    await Parse.User.become(sessionToken).then(() => {
      window.localStorage.setItem("accesstoken", sessionToken);
    });
    // console.log("me res ", res);
    if (res.data) {
      let _user = res.data;
      localStorage.setItem("UserInformation", JSON.stringify(_user));
      localStorage.setItem("accesstoken", _user.sessionToken);
      localStorage.setItem("scriptId", true);
      if (_user.ProfilePic) {
        localStorage.setItem("profileImg", _user.ProfilePic);
      } else {
        localStorage.setItem("profileImg", "");
      }
      // Check extended class user role and tenentId
      try {
        const userSettings = appInfo.settings;
        await Parse.Cloud.run("getUserDetails")
          .then(async (extUser) => {
            if (extUser) {
              const IsDisabled = extUser?.get("IsDisabled") || false;
              if (!IsDisabled) {
                const userRole = extUser?.get("UserRole");
                const menu =
                  userRole &&
                  userSettings.find((menu) => menu.role === userRole);
                if (menu) {
                  const _currentRole = userRole;
                  const _role = _currentRole.replace("contracts_", "");
                  localStorage.setItem("_user_role", _role);
                  const extInfo_stringify = JSON.stringify([extUser]);
                  localStorage.setItem("Extand_Class", extInfo_stringify);
                  const extInfo = JSON.parse(JSON.stringify(extUser));
                  localStorage.setItem("userEmail", extInfo?.Email);
                  localStorage.setItem("username", extInfo?.Name);
                  if (extInfo?.TenantId) {
                    const tenant = {
                      Id: extInfo?.TenantId?.objectId || "",
                      Name: extInfo?.TenantId?.TenantName || ""
                    };
                    localStorage.setItem("TenantId", tenant?.Id);
                    //useDispatch(showTenant(tenant?.Name));
                    localStorage.setItem("TenantName", tenant?.Name);
                  }
                  localStorage.setItem("PageLanding", menu.pageId);
                  localStorage.setItem("defaultmenuid", menu.menuId);
                  localStorage.setItem("pageType", menu.pageType);
                //  setState({ loading: false });
                  if (isEnableSubscription) {
                    if (isFreeplan) {
                      useNavigation(`/${menu.pageType}/${menu.pageId}`);
                    } else {
                      useNavigation(`/subscription`, { replace: true });
                    }
                  } else {
                    alert(t("registered-user-successfully"));
                    navigate(`/${menu.pageType}/${menu.pageId}`);
                  }
                } else {
                  setState({
                    loading: false,
                    alertType: "danger",
                    alertMsg: t("role-not-found")
                  });
                  setTimeout(() => {
                    setState({ loading: false, alertMsg: "" });
                  }, 2000);
                }
              } else {
                // setState({
                //   loading: false,
                //   alertType: "danger",
                //   alertMsg: t("do-not-access-contact-admin")
                // });
                setTimeout(() => {
                  //setState({ loading: false, alertMsg: "" });
                }, 2000);
              }
            }
          })
          .catch((error) => {
            console.log("error in fetch extuser", error);
            // setState({
            //   loading: false,
            //   alertType: "danger",
            //   alertMsg: t("do-not-access-contact-admin")
            // });
            setTimeout(() => {
             // setState({ loading: false, alertMsg: "" });
            }, 2000);
          });
      } catch (error) {
        // alert(`${error.message}`);
        // setState({
        //   loading: false,
        //   alertType: "danger",
        //   alertMsg: `${error.message}`
        // });
        setTimeout(() => {
          //setState({ loading: false, alertMsg: "" });
        }, 2000);
        console.log(error);
      }
    }
  };
   const handleFreePlan = async (id) => {
      try {
        const params = { userId: id };
        const res = await Parse.Cloud.run("freesubscription", params);
        if (res.status === "error") {
          alert(res.result);
        }
      } catch (err) {
        console.log("err in free subscribe", err.message);
        alert("something-went-wrong-mssg");
      }
    };


     export const generalLoginService = async (email, password) => {
       // navigate('/dashboard');
        localStorage.removeItem("accesstoken");
        //event.preventDefault();
          //const { email, password } = state;
          if (email && password) {
            try {
              localStorage.setItem("appLogo", appInfo.applogo);
              const user = await Parse.User.logIn(email, password);
              if (user) {
                let _user = user.toJSON();
                localStorage.setItem("UserInformation", JSON.stringify(_user));
                localStorage.setItem("userEmail", email);
                localStorage.setItem("accesstoken", _user.sessionToken);
                localStorage.setItem("scriptId", true);
                if (_user.ProfilePic) {
                  localStorage.setItem("profileImg", _user.ProfilePic);
                } else {
                  localStorage.setItem("profileImg", "");
                }
                // Check extended class user role and tenentId
                try {
                  const userSettings = appInfo.settings;
                  await Parse.Cloud.run("getUserDetails")
                    .then(async (extUser) => {
                      if (extUser) {
                        // console.log("extUser", extUser, extUser?.get("IsDisabled"));
                        const IsDisabled = extUser?.get("IsDisabled") || false;
                        if (!IsDisabled) {
                          const userRole = extUser?.get("UserRole");
                          const menu =
                            userRole &&
                            userSettings.find((menu) => menu.role === userRole);
                          if (menu) {
                            const _currentRole = userRole;
                            const redirectUrl =
                              location?.state?.from ||
                              `/${menu.pageType}/${menu.pageId}`;
                            let _role = _currentRole.replace("contracts_", "");
                            localStorage.setItem("_user_role", _role);
                            const checkLanguage = extUser?.get("Language");
                            if (checkLanguage) {
                              checkLanguage && i18n.changeLanguage(checkLanguage);
                            }
    
                            const results = [extUser];
                            const extUser_str = JSON.stringify(results);
                            localStorage.setItem("Extand_Class", extUser_str);
                            const extInfo = JSON.parse(JSON.stringify(extUser));
                            localStorage.setItem("userEmail", extInfo.Email);
                            localStorage.setItem("username", extInfo.Name);
                            if (extInfo?.TenantId) {
                              const tenant = {
                                Id: extInfo?.TenantId?.objectId || "",
                                Name: extInfo?.TenantId?.TenantName || ""
                              };
                              localStorage.setItem("TenantId", tenant?.Id);
                              //useDispatch(showTenant(tenant?.Name));
                              localStorage.setItem("TenantName", tenant?.Name);
                            }
                            localStorage.setItem("PageLanding", menu.pageId);
                            localStorage.setItem("defaultmenuid", menu.menuId);
                            localStorage.setItem("pageType", menu.pageType);
                            if (isEnableSubscription) {
                              const LocalUserDetails = {
                                name: results[0].get("Name"),
                                email: results[0].get("Email"),
                                phone: results[0]?.get("Phone") || "",
                                company: results[0].get("Company")
                              };
                              localStorage.setItem(
                                "userDetails",
                                JSON.stringify(LocalUserDetails)
                              );
                              const res = await fetchSubscription();
                              const plan = res.plan;
                              const billingDate = res.billingDate;
                              if (plan === "freeplan") {
                                //setState({ ...state, loading: false });
                                //useNavigate(redirectUrl);
                              } else if (billingDate) {
                                if (new Date(billingDate) > new Date()) {
                                  localStorage.removeItem("userDetails");
                                  // Redirect to the appropriate URL after successful login                              setState({ ...state, loading: false });
                                  //setState({ ...state, loading: false });
                                  //useNavigate(redirectUrl);
                                } else {
                                  //setState({ ...state, loading: false });
                                  //handlePaidRoute(plan);
                                }
                              } else {
                                //setState({ ...state, loading: false });
                                //handlePaidRoute(plan);
                              }
                            } else {
                              //setState({ ...state, loading: false });
                              // Redirect to the appropriate URL after successful login
                              //useNavigate(redirectUrl);
                            }
                            return  "hello"
                          } else {
                            return
                            //setState({ ...state, loading: false });
                            //setIsModal(true);
                          }

                        } else {
                        //   setState({
                        //     ...state,
                        //     loading: false,
                        //     alertType: "danger",
                        //     alertMsg:
                        //       "You don't have access, please contact the admin."
                        //   });
                          //logOutUser();
                        }
                      } else {
                        if (isEnableSubscription) {
                        //  setState({ ...state, loading: false });
                        //  setIsModal(true);
                        } else {
                         // setState({ ...state, loading: false });
                        //   setState({
                        //     ...state,
                        //     loading: false,
                        //     alertType: "danger",
                        //     alertMsg: "User not found."
                        //   });
                          //logOutUser();
                        }
                      }
                    })
                    .catch((error) => {
                      // const payload = { sessionToken: user.getSessionToken() };
                      // handleSubmitbtn(payload);
                    //   setState({
                    //     ...state,
                    //     loading: false,
                    //     alertType: "danger",
                    //     alertMsg: `Something went wrong.`
                    //   });
                    //   setTimeout(() =>
                    //      setState({ ...state, alertMsg: "" }), 2000);
                      console.error("Error while fetching Follow", error);
                    });
                } catch (error) {
                //   setState({
                //     ...state,
                //     loading: false,
                //     alertType: "danger",
                //     alertMsg: `${error.message}`
                //   });
                  console.log(error);
                //   setTimeout(() => setState({ ...state, alertMsg: "" }), 2000);
                }
              }
            } catch (error) {
            //   setState({
            //     ...state,
            //     loading: false,
            //     alertType: "danger",
            //     alertMsg: "Invalid username or password!"
            //   });
              console.error("Error while logging in user", error);
            } finally {
            //   setTimeout(
            //     () => setState((prev) => ({ ...prev, alertMsg: "" })),
            //     2000
            //   );
            }
          }
        
      };

      