# Meme Card Battle — App

Десктопная версия клиентской части игры **Meme Card Battle** на базе **Tauri v2** с поддержкой автоматического обновления через **GitHub Releases**.

> **Фронтенд-репозиторий:** [Meme-Card-Battle-Frontend](https://github.com/BoltHack/Meme-Card-Battle-Frontend)  
> **Бэкенд-репозиторий:** [Meme-Card-Battle-Backend](https://github.com/BoltHack/Meme-Card-Battle-Backend)

---

## Предварительные требования

Для локального запуска и сборки проекта в системе должны быть установлены:

- **Node.js** (версии 18 или выше) и `npm`.
- **Rust** и менеджер пакетов **Cargo** — устанавливаются через официальный инсталлятор [rustup.rs](https://rustup.rs).
- **Системные зависимости для вашей ОС:**
  - **Windows:** Microsoft C++ Build Tools (из Visual Studio Installer) и WebView2 (встроен в Windows 10/11).
  - **macOS:** Xcode Command Line Tools (`xcode-select --install`).
  - **Linux (Ubuntu/Debian):**
    ```bash
    sudo apt update && sudo apt install libwebkit2gtk-4.1-dev build-essential curl wget file libxdo-dev libssl-dev libayatana-appindicator3-dev librsvg2-dev
    ```

---

## Установка и запуск

1. **Клонируйте репозиторий и перейдите в папку проекта:**

   ```bash
   git clone https://github.com/BoltHack/Meme-Card-Battle-App
   cd Meme-Card-Battle-App
   ```

2. **Установите JS-зависимости:**

   ```bash
   npm install
   ```

3. **Настройте адреса API:**
   Откройте файл `src/api/api.ts` и заполните его по следующему шаблону:

   ```ts
   const api = {
     API_BASE_URL: "your_base_url",         // адрес базы данных, например http://localhost:3000
     API_BACKEND_URL: "your_backend_url",   // адрес бэкенда, например http://localhost:3000
     API_SOCKET_URL: "your_socket_url",     // адрес веб-сокета, например http://localhost:3000
     API_FRONTEND_URL: "your_frontend_url", // адрес веб-сокета, например http://localhost:5173
   };

   export default api;
   ```

   > [!ВАЖНО]
   > Значение `API_FRONTEND_URL` должно совпадать с адресом, указанным в поле `"devUrl"` в файле `src-tauri/tauri.conf.json`.

4. **Запустите приложение в режиме разработки:**
   Команда автоматически поднимет фронтенд-сервер и откроет нативное окно приложения с поддержкой Hot-Reload.
   ```bash
   npm run tauri dev
   ```

---

## Сборка приложения

Чтобы скомпилировать фронтенд и упаковать проект в готовый установщик (`.exe`, `.dmg`, `.deb` и др.):

```bash
npm run tauri build
```

Готовые исполняемые файлы и установщики появятся в директории:
`src-tauri/target/release/bundle/`

---

## Полезная информация по разработке

- **Конфигурация окна:** Размеры, полноэкранный режим и другие параметры задаются в `src-tauri/tauri.conf.json` (блок `app.windows`).
- **Автоматические обновления (Tauri Updater):** Для настройки автообновлений из собственного форка укажите ссылку на ваш `latest.json` в `plugins.updater.endpoints` и обновите `pubkey`.
- **Обновление иконок:** Для генерации иконок под все платформы положите исходный файл `1024x1024.png` и выполните:
  ```bash
  npm run tauri icon путь/к/логотипу.png
  ```
- **CORS на бэкенде:** В релизе запросы идут с `tauri://localhost` и `http://tauri.localhost` — добавьте их в белый список CORS на сервере.
