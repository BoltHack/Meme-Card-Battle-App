import { Helmet } from "react-helmet-async";
import { useEffect, useState } from "react";
import { openUrl } from "@tauri-apps/plugin-opener";

import { LoginPage } from "./Login.tsx";
import { RegisterPage } from "./Register.tsx";

import styles from "../AuthPage/Card.Auth.module.css";

import axios from "axios";
axios.defaults.withCredentials = true;
axios.defaults.headers.common["api-access"] = "true";
axios.defaults.headers.common["ngrok-skip-browser-warning"] = "true";
axios.defaults.headers.common["skip_zrok_interstitial"] = "true";

import usePageRender from "../../tools/PageRender.ts";

import { ErrorPage } from "../../components/ErrorPage/Error.tsx";
import { LoadingPage } from "../../components/LoadingPage/Loading.tsx";
import api from "../../api/api.ts";
import toast from "react-hot-toast";

interface TitleSettings {
  title: string;
}

export const SignInPage = ({ title }: TitleSettings) => {
  const [passwordVisible, setPasswordVisible] = useState(false);

  const [modalType, setModalType] = useState("main");

  const { loading, error, socket } = usePageRender(
    `${api.API_BACKEND_URL}/auth/sign-in`,
  );

  const toggleModal = (type: string) => {
    setModalType(type);
  };
  const toggleVisible = () => {
    setPasswordVisible(!passwordVisible);
  };

  useEffect(() => {
    const socketDisconnect = () => {
      if (socket.connected) socket.disconnect();
    };

    const timerId = setTimeout(socketDisconnect, 1000);

    return () => {
      clearTimeout(timerId);
    };
  }, [socket]);

  useEffect(() => {
    const handleLinkClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement).closest("a");

      if (anchor && anchor.href) {
        const isExternal = /^https?:\/\//.test(anchor.href);

        if (isExternal) {
          e.preventDefault();
          openUrl(anchor.href).catch((err) =>
            console.error("Не удалось открыть ссылку:", err),
          );
        }
      }
    };

    document.addEventListener("click", handleLinkClick);
    return () => document.removeEventListener("click", handleLinkClick);
  }, []);

  useEffect(() => {
    const handleAction = (e: Event) => {
      if (e.type === "contextmenu") e.preventDefault();
    };

    window.addEventListener("contextmenu", handleAction);

    return () => {
      window.removeEventListener("contextmenu", handleAction);
    };
  }, []);

  if (loading) return <LoadingPage />;
  if (error) return <ErrorPage error={error} />;

  return (
    <div className={styles["body-wrapper"]}>
      <Helmet>
        <title>{title}</title>
      </Helmet>
      <div className={styles["overlay"]}></div>

      <div className={styles["auth-modal"]}>
        {modalType === "main" ? (
          <div className={styles["main-modal"]}>
            <h2>
              Войдите или <br />
              зарегистрируйтесь за считанные секунды
            </h2>
            <p className={styles["subtitle"]}>
              Воспользуйтесь своей электронной почтой или другим сервисом, чтобы
              начать игру. Это бесплатно!
            </p>

            <div className={styles["auth-buttons"]}>
              <div
                className={styles["btn"]}
                onClick={() => toggleModal("login")}
              >
                <div className={styles["icon-container"]}>
                  <div className={styles["icon-svg"]}>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-key-square-icon lucide-key-square"
                    >
                      <path d="M12.4 2.7a2.5 2.5 0 0 1 3.4 0l5.5 5.5a2.5 2.5 0 0 1 0 3.4l-3.7 3.7a2.5 2.5 0 0 1-3.4 0L8.7 9.8a2.5 2.5 0 0 1 0-3.4z" />
                      <path d="m14 7 3 3" />
                      <path d="m9.4 10.6-6.814 6.814A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814" />
                    </svg>
                  </div>
                </div>
                <span>Войти в аккаунт</span>
              </div>

              <div
                className={styles["btn"]}
                onClick={() => toggleModal("register")}
              >
                <div className={styles["icon-container"]}>
                  <div className={styles["icon-svg"]}>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-log-in-icon lucide-log-in"
                    >
                      <path d="m10 17 5-5-5-5" />
                      <path d="M15 12H3" />
                      <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                    </svg>
                  </div>
                </div>
                <span className={styles["icon-content"]}>
                  Зарегистрироваться
                </span>
              </div>
            </div>

            <a
              href="#"
              className={styles["more-options"]}
              onClick={() => toast.error("Функция находится в разработке.")}
            >
              Просмотреть другие варианты
            </a>

            <p className={styles["terms"]}>
              Продолжая, вы принимаете{" "}
              <a
                href={`${api.API_FRONTEND_URL}/documents/terms-of-use`}
                target="_blank"
                rel="noreferrer"
              >
                Условия использования
              </a>{" "}
              игры. Прочитайте нашу{" "}
              <a
                href={`${api.API_FRONTEND_URL}/documents/privacy-policy`}
                target="_blank"
                rel="noreferrer"
              >
                Политику конфиденциальности
              </a>
              .
            </p>

            <hr />

            <div style={{ marginTop: "20px" }}></div>

            <button
              className={styles["btn-other"]}
              onClick={() => toast.error("Функция находится в разработке.")}
            >
              Регистрация для команд / клубов
            </button>
          </div>
        ) : modalType === "login" ? (
          <LoginPage
            toggleModal={toggleModal}
            toggleVisible={toggleVisible}
            passwordVisible={passwordVisible}
          />
        ) : modalType === "register" ? (
          <RegisterPage
            toggleModal={toggleModal}
            toggleVisible={toggleVisible}
            passwordVisible={passwordVisible}
          />
        ) : (
          ""
        )}
      </div>
      <footer>
        <div className={styles["footer-container"]}>
          <div className={styles["footer-content"]}>
            <div className={styles["footer-item"]}>
              <span>
                <a
                  href={`${api.API_FRONTEND_URL}/documents/privacy-policy`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Политика конфиденциальности
                </a>
              </span>
            </div>
            <div className={styles["footer-item"]}>
              <span>
                <a
                  href={`${api.API_FRONTEND_URL}/documents/terms-of-use`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Условия использования
                </a>
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
