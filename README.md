# Meme Card Battle — App

Десктопная версия клиентской части игры **Meme Card Battle** на базе **Tauri v2**.

> **Фронтенд-репозиторий:** [Meme-Card-Battle-Frontend](https://github.com/BoltHack/Meme-Card-Battle-Frontend)  
> **Бэкенд-репозиторий:** [Meme-Card-Battle-Backend](https://github.com/BoltHack/Meme-Card-Battle-Backend)

---

## Предварительные требования

Для локального запуска и сборки проекта в системе должны быть установлены:

* **Node.js** (версии 18 или выше) и `npm`.
* **Rust** и менеджер пакетов **Cargo** — устанавливаются через официальный инсталлятор [rustup.rs](https://rustup.rs).
* **Системные зависимости для вашей ОС:**
  * **Windows:** Microsoft C++ Build Tools (из Visual Studio Installer) и WebView2 (встроен в Windows 10/11).
  * **macOS:** Xcode Command Line Tools (`xcode-select --install`).
  * **Linux (Ubuntu/Debian):**
    ```bash
    sudo apt update && sudo apt install libwebkit2gtk-4.1-dev build-essential curl wget file libxdo-dev libssl-dev libayatana-appindicator3-dev librsvg2-dev
    ```

---

## Установка и запуск

1. **Клонируйте репозиторий и перейдите в папку проекта:**
   ```bash
   git clone <URL_ВАШЕГО_РЕПОЗИТОРИЯ>
   cd <ПАПКА_ПРОЕКТА>
   ```

2. **Установите JS-зависимости:**
   ```bash
   npm install
   ```

3. **Запустите приложение в режиме разработки:**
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

* **Конфигурация окна:** Размеры окна, полноэкранный режим и другие параметры настраиваются в `src-tauri/tauri.conf.json` (раздел `app.windows`).
* **Обновление иконок:** Чтобы перегенерировать иконки для всех платформ, поместите квадратный логотип (`1024x1024.png`) и выполните:
  ```bash
  npm run tauri icon путь/к/логотипу.png
  ```
* **CORS на бэкенде:** В релизной сборке приложение отправляет запросы с протоколов `tauri://localhost` и `http://tauri.localhost` — они должны быть разрешены в настройках CORS сервера.