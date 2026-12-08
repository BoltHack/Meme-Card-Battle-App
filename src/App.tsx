import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
} from "react-router-dom";

import { getVersion } from "@tauri-apps/api/app";
import { check } from "@tauri-apps/plugin-updater";
import { relaunch } from "@tauri-apps/plugin-process";

import toast, { Toaster } from "react-hot-toast";

import { SignInPage } from "./pages/AuthPage/SignIn.tsx";

import { ErrorPage } from "./components/ErrorPage/Error.tsx";
import { PlayPage } from "./pages/PlayPage/Play/Play.tsx";
import { useEffect } from "react";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/play" replace />,
  },
  {
    path: "/auth/sign-in",
    element: <SignInPage title="Войдите в свою учётную запись MCB" />,
  },

  {
    path: "/play",
    element: <PlayPage />,
  },
  {
    path: "*",
    element: <ErrorPage error={{ code: 404, message: "not found" }} />,
  },
]);

function App() {
  useEffect(() => {
    const checkForUpdates = async () => {
      try {
        const currentVersion = await getVersion();
        console.log(`Текущая версия программы: ${currentVersion}`);

        const update = await check();
        if (update) {
          toast.success(`Доступно обновление: ${update.version}`);
          await update.downloadAndInstall();
          toast.success("Обновление готово. Перезапуск игры...");
          await relaunch();
        }
      } catch (error: any) {
        console.error("Ошибка при проверке обновлений:", error);
      }
    };

    checkForUpdates();
  }, []);
  return (
    <>
      <Toaster
        position="top-right"
        // limit={1}
        containerStyle={{
          top: 20,
          right: 20,
        }}
        toastOptions={{
          className: "custom-toast",
          success: {
            className: "custom-toast custom-toast-success",
            iconTheme: {
              primary: "#74c69d",
              secondary: "transparent",
            },
          },
          error: {
            className: "custom-toast custom-toast-error",
            iconTheme: {
              primary: "#d90429",
              secondary: "transparent",
            },
          },
        }}
      />
      <main>
        <RouterProvider router={router} />
      </main>
    </>
  );
}
export default App;
