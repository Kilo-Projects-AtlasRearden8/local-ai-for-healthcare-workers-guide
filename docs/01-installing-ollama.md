# 1. Installing Ollama on a Work or Home Computer

Ollama is free software that runs large language models (LLMs) entirely on your own computer. No account, no API key, and no internet connection is required after installation. For healthcare workers, that means patient-education drafts never leave your machine.

This guide walks you through installing Ollama step by step on Windows, macOS, and Linux, then verifying that it works.

## What Ollama does (and does not do)

Ollama downloads an AI model file to your computer and runs it locally. When you ask the model a question, your computer does the thinking. Nothing is sent to Ollama's servers, to Asdale Dynamics, or to any cloud provider.

Important: Ollama is a tool for drafting and explaining general health information. It is not a medical device, and it does not replace clinical judgment. See the safety and privacy guide for more.

## Step 0: Check that your computer can run Ollama

You do not need a powerful workstation, but Ollama does need a modern operating system and a few gigabytes of free disk space.

| Operating system | Minimum requirement |
|---|---|
| Windows | Windows 10 or 11, 8 GB RAM, 10 GB free disk space |
| macOS | macOS 12 Monterey or newer, 8 GB RAM, 10 GB free disk space |
| Linux | Ubuntu 20.04 or newer (or similar), 8 GB RAM, 10 GB free disk space |

If your work computer is managed by hospital IT, you may not have permission to install new software. Ask your IT department before proceeding. If installation is blocked on a work machine, use a personal computer at home for drafting, then transfer the finished handout by hospital-approved channels.

## Step 1: Download Ollama

### Windows

1. Open your web browser and go to https://ollama.com/download
2. Click **Download Ollama for Windows**.
3. Open the downloaded installer (usually named something like `OllamaSetup.exe`).
4. Follow the prompts. Accept the license agreement and choose the default install location.
5. When installation finishes, click **Finish**.

Ollama runs in the background. You should see a small Ollama icon in the system tray (near the clock).

### macOS

1. Open your web browser and go to https://ollama.com/download
2. Click **Download Ollama for macOS**.
3. Open the downloaded `.dmg` file and drag Ollama into your Applications folder.
4. Open Ollama from Applications or Spotlight.
5. The first time you open it, macOS may warn that the app was downloaded from the internet. Open **System Settings > Privacy & Security**, scroll to the bottom, and click **Open Anyway** next to Ollama.

Ollama runs in the menu bar near the top-right of your screen.

### Linux

1. Open a terminal.
2. Run the official install script:

```bash
curl -fsSL https://ollama.com/install.sh | sh
```

3. The script downloads and installs Ollama, then starts it as a background service.

If you do not have `curl` installed, install it first. On Ubuntu or Debian:

```bash
sudo apt update && sudo apt install curl
```

## Step 2: Verify Ollama is running

Open a terminal (Command Prompt or PowerShell on Windows, Terminal on macOS or Linux) and run:

```bash
ollama --version
```

You should see output like:

```
ollama version is 0.5.x
```

If you see "command not found" or "ollama is not recognized," restart your computer and try again. On Windows, you may need to close and reopen your terminal so it picks up the new installation.

Next, confirm Ollama can reach its local server:

```bash
curl http://localhost:11434/api/tags
```

You should see a JSON response. If the model list is empty, that is normal: no models have been downloaded yet.

## Step 3: Download your first model

Models are the actual AI brains. You download one, and it stays on your computer. For beginner patient-education work, a small general-purpose model is a good starting place.

Run:

```bash
ollama run llama3.2:3b
```

Ollama will download the model (about 2 GB) and then open a chat prompt. Type something like:

```
Explain high blood pressure in plain language for an older adult.
```

When you are done, type `/bye` to exit the chat. The model stays installed on your computer for next time.

## Step 4: Using Ollama without a terminal (optional)

If you prefer buttons and windows over typing commands, you can pair Ollama with a free desktop chat app such as Enchanted (macOS) or Mellen (Windows/Linux). These apps connect to Ollama running on your computer and give you a familiar chat interface. They do not send your data anywhere; they just talk to your local Ollama server.

Installing one of these is optional. Everything in this manual works with the terminal alone.

## Troubleshooting

**Problem: `ollama` command is not found.**
- Restart your terminal.
- On Windows, reinstall Ollama and make sure "Add to PATH" is checked during setup.

**Problem: Download is slow or fails.**
- Ollama downloads models over the internet the first time. After that, no internet is needed.
- If hospital Wi-Fi blocks the download, try a personal hotspot or home network, then use the computer offline afterward.

**Problem: "Insufficient memory" or model will not start.**
- Choose a smaller model, such as `llama3.2:1b` instead of `llama3.2:3b`. Smaller models need less RAM but may write less polished text.

**Problem: Hospital IT blocks the installer.**
- Do not try to bypass work computer restrictions. Install on a personal device instead, and follow your organization's policies for transferring files.

## What comes next

Once Ollama is installed and you have downloaded a model, you are ready to pick the right model for patient-education writing. Continue to the model selection guide.

*Local link: [2. Picking Private Models](02-picking-models.md)*
