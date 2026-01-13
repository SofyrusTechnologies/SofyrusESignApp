import React, { useEffect, useState } from "react";
import Title from "../components/Title";
import { useNavigate } from "react-router-dom";
import login_img from "../assets/images/login_img.svg";
import Parse from "parse";
import Alert from "../primitives/Alert";
import { appInfo } from "../constant/appinfo";
import { useDispatch } from "react-redux";
import { fetchAppInfo } from "../redux/reducers/infoReducer";
import { emailRegex, isEnableSubscription } from "../constant/const";
import { getAppLogo } from "../constant/Utils";
import { useTranslation } from "react-i18next";

function ForgotPassword() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [state, setState] = useState({ email: "", password: "", hideNav: "" });
  const [sentStatus, setSentStatus] = useState("");
  const [image, setImage] = useState();

  const handleChange = (event) => {
    let { name, value } = event.target;
    if (name === "email") {
      value = value?.toLowerCase()?.replace(/\s/g, "");
    }
    setState({ ...state, [name]: value });
  };

  const resize = () => {
    let currentHideNav = window.innerWidth <= 760;
    if (currentHideNav !== state.hideNav) {
      setState({ ...state, hideNav: currentHideNav });
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!emailRegex.test(state.email)) {
      alert("Please enter a valid email address.");
    } else {
      localStorage.setItem("appLogo", appInfo.applogo);
      localStorage.setItem("userSettings", JSON.stringify(appInfo.settings));
      if (state.email) {
        const username = state.email;
        try {
          await Parse.User.requestPasswordReset(username);
          setSentStatus("success");
        } catch (err) {
          console.log("err ", err.code);
          setSentStatus("failed");
        } finally {
          setTimeout(() => setSentStatus(""), 1000);
        }
      }
    }
  };

  useEffect(() => {
    dispatch(fetchAppInfo());
    saveLogo();
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
    // eslint-disable-next-line
  }, []);
  const saveLogo = async () => {
    try {
      await Parse.User.logOut();
    } catch (err) {
      console.log("err while logging out ", err);
    }
    if (isEnableSubscription) {
      const app = await getAppLogo();
      if (app?.logo) {
        setImage(app?.logo);
      } else {
        setImage(appInfo?.applogo || undefined);
      }
    } else {
      setImage(appInfo?.applogo || undefined);
    }
  };
  return (
    <div>
      <Title title="Forgot password page" />
      {sentStatus === "success" && (
        <Alert type="success">{t("reset-password-alert-1")}</Alert>
      )}
      {sentStatus === "failed" && (
        <Alert type={"danger"}>{t("reset-password-alert-2")}</Alert>
      )}
      <div className="md:p-10 lg:p-16">
        <div className="md:p-4 lg:p-10 p-4 bg-base-100 text-base-content op-card flex justify-center items-center">
          <div className="w-full max-w-md">
            <form onSubmit={handleSubmit} className="w-full">
              <h2 className="text-[30px] mt-6 text-left">{t("welcome")}</h2>
              <span className="text-[12px] text-[#878787] text-center">
                {t("reset-password-alert-3")}
              </span>
              <div className="w-full my-4 bg-base-100 shadow-md outline outline-1 outline-slate-300/50">
                <div className="px-6 py-4">
                  <label className="block text-xs">{t("email")}</label>
                  <input
                    type="email"
                    name="email"
                    className="outline outline-1 outline-slate-200 op-input-bordered op-input-sm 
             hover:outline-slate-500 focus:outline-slate-500 focus:outline-2
             w-full text-xs"
                    value={state.email}
                    onChange={handleChange}
                    onInvalid={(e) => e.target.setCustomValidity(t("input-required"))}
                    onInput={(e) => e.target.setCustomValidity("")}
                    required
                  />
                  <hr className="my-2 border-none" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-center text-xs font-bold">
                <button type="submit" className="h-[3rem] bg-[#053354] text-slate-200 border-2 border-transparent 
             hover:border-[#053354] hover:text-[#053354] hover:bg-white
             transition-all duration-300">
                  {t("submit")}
                </button>
                <button
                  onClick={() => navigate("/", { replace: true })}
                  className="bg-[#96d0d8] border-2 border-transparent 
             hover:border-[#053354] hover:text-[#053354] hover:bg-white
             transition-all duration-300"
                >
                  {t("login")}
                </button>
              </div>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
}

export default ForgotPassword;
