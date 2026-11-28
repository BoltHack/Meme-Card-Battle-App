# Meme Card Battle — App

Десктопная версия клиентской части игры **Meme Card Battle** на базе Tauri.

> **Фронтенд-репозиторий:** [Meme-Card-Battle-Frontend](https://github.com/BoltHack/Meme-Card-Battle-Frontend)

> **Бэкенд-репозиторий:** [Meme-Card-Battle-Backend](https://github.com/BoltHack/Meme-Card-Battle-Backend)

---

## Установка и настройка Tauri (десктоп-версия)

Инструкция по добавлению **Tauri v2** в уже существующий фронтенд-проект (Vite, React, Vue, Next.js и др.).

### 1. Предварительные требования

Перед установкой убедитесь, что в системе установлены:

* **Node.js** (версии 18 или выше) и `npm` / `yarn` / `pnpm`.
* **Rust** и менеджер пакетов **Cargo**. Установить можно через официальный инсталлятор [rustup.rs](https://rustup.rs).
* **Системные зависимости для ОС:**
  * **Windows:** Microsoft C++ Build Tools (из Visual Studio Installer) и WebView2 (уже встроен в Windows 10/11).
  * **macOS:** Xcode Command Line Tools (`xcode-select --install`).
  * **Linux (Ubuntu/Debian):** `sudo apt update && sudo apt install libwebkit2gtk-4.1-dev build-essential curl wget file libxdo-dev libssl-dev libayatana-appindicator3-dev librsvg2-dev`.

---

### 2. Установка Tauri CLI в проект

Откройте терминал в корне вашего фронтенд-проекта и выполните установку пакетов:

```bash
npm install -D @tauri-apps/cli@latest
npm install @tauri-apps/api@latest
```

Добавьте скрипт для запуска в ваш `package.json`:

```json
{
  "scripts": {
    "tauri": "tauri"
  }
}
```

---

### 3. Инициализация Tauri

Запустите мастер инициализации внутри проекта:

```bash
npm run tauri init
```

Мастер задаст несколько вопросов. Укажите значения под ваш проект:

1. **What is your app name?** — Название приложения (например, `Meme Card Battle`).
2. **What should the window title be?** — Заголовок окна.
3. **Where are your web assets located?** — Путь к папке со сборкой фронтенда относительно `src-tauri` (обычно `../dist` для Vite или `../build` для CRA).
4. **What is the url of your dev server?** — Локальный адрес разработки (например, `http://localhost:5173`).
5. **What is your frontend dev command?** — Команда запуска dev-сервера (например, `npm run dev`).
6. **What is your frontend build command?** — Команда финальной сборки фронтенда (например, `npm run build`).

После этого в проекте появится папка `src-tauri/` с конфигурацией и Rust-кодом.

---

### 4. Запуск и сборка

* **Запуск в режиме разработки:**
  Команда автоматически поднимет ваш фронтенд-сервер и откроет нативное окно приложения с поддержкой Hot-Reload.
  ```bash
  npm run tauri dev
  ```

* **Сборка готового установщика (`.exe`, `.dmg`, `.deb`):**
  Команда скомпилирует фронтенд и упакует его в нативный исполняемый файл.
  ```bash
  npm run tauri build
  ```
  Готовые файлы и установщики появятся в папке `src-tauri/target/release/bundle/`.

---

### 5. Полезные советы при переносе веб-проекта

* **Иконки приложения:** Положите квадратный логотип (`1024x1024.png`) в корень и выполните `npm run tauri icon путь/к/логотипу.png` — Tauri сам сгенерирует все нужные форматы для Windows, macOS и Linux.
* **Запросы к бэкенду:** В продакшн-сборке фронтенд работает по протоколу `tauri://localhost`. Убедитесь, что в настройках CORS вашего сервера (Express) разрешены запросы с `tauri://localhost` и `http://tauri.localhost`.
* **Окно приложения:** Настроить размеры окна, полноэкранный режим или запретить изменение размера можно в файле `src-tauri/tauri.conf.json` в разделе `app.windows`.