# ChatGPT Linux Wrapper

Minimal Electron desktop wrapper for `https://chatgpt.com/`.

## What it does

- Opens ChatGPT in a dedicated Linux desktop window
- Keeps Electron security defaults tight for a remote site
- Keeps ChatGPT, OpenAI auth, and Google SSO pages inside the app session
- Denies runtime browser permissions such as camera, microphone, and notifications
- Opens non-auth external links in the system browser

## Prerequisites

- Ubuntu 24.04
- Node.js 18+ and npm

## Run

```bash
npm install
npm start
```

If Chromium sandboxing is blocked by the environment, use:

```bash
npm run start:no-sandbox
```

Or:

```bash
ELECTRON_DISABLE_SANDBOX=1 npm start
```

## Package

```bash
npm run package
```

Build output will be created in `dist/`.

Generated artifacts are named like:

```bash
ChatGPT-0.1.0-x64.AppImage
ChatGPT-0.1.0-amd64.deb
```

Linux packaging uses the app icon at `build/icon.svg`.

## Notes

- You sign in with your normal ChatGPT account in the app window.
- Google SSO must stay inside the Electron window. If auth pages are pushed to the system browser, OpenAI session state breaks and login can fail.
- This wrapper depends on network access to `chatgpt.com`.
- Keep sandboxing enabled on a normal desktop system. The no-sandbox mode is only a fallback for restricted environments.
- Browser permission prompts are blocked by default in this wrapper.
- If Ubuntu is missing packaging libraries, install them before running the package step:

```bash
sudo apt update
sudo apt install -y fakeroot dpkg rpm
```

## Retest login

1. Stop the current app if it is running.
2. Start it again with `npm start` or `npm run start:no-sandbox`.
3. Click `Continue with Google`.
4. Complete Google sign-in inside the app popup window, not in your normal browser.
