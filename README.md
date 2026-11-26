# Local AI for Healthcare Workers

A beginner manual for healthcare workers who want to run AI entirely offline. Install Ollama, pick private models, and prepare patient-education materials locally. No account, no API keys, no cloud data. Education only &mdash; never medical advice.

Produced by **Asdale Dynamics, LLC** (Dylan Asdale, registered nurse turned AI author, Indiana). Part of the beginner-friendly AI education series that also includes *The Massive AI Manual* and dylanasdale.github.io.

## What this is

- Step-by-step guide to installing Ollama on Windows, macOS, and Linux
- Help picking a local model that fits your computer
- A repeatable workflow for turning clinical instructions into plain-language patient handouts
- Safety, privacy, and education-only use guidance

## What this is not

- Medical advice or a substitute for clinical judgment
- A HIPAA compliance tool
- A cloud AI service. Nothing you type is uploaded anywhere.

## Contents

- docs/01-installing-ollama.md &mdash; Installing Ollama
- docs/02-picking-models.md &mdash; Picking Private Models
- docs/03-preparing-patient-materials.md &mdash; Preparing Patient-Education Materials
- docs/04-safety-privacy.md &mdash; Safety, Privacy & Education-Only Use
- site/ &mdash; static HTML version of this manual (open site/index.html in your browser)

## Usage

Prerequisites: a Windows, macOS, or Linux computer with at least 8 GB RAM and 10 GB of free disk space. If you use a work computer managed by hospital IT, ask your IT department before installing.

### 1. Install Ollama

macOS or Linux:

```bash
curl -fsSL https://ollama.com/install.sh | sh
```

Windows: download the installer from https://ollama.com/download and run it.

### 2. Verify the installation

```bash
ollama --version
```

You should see output like `ollama version is 0.5.x`.

### 3. Confirm the local server responds

```bash
curl http://localhost:11434/api/tags
```

### 4. Download your first model

```bash
ollama pull llama3.2:3b
```

### 5. Start a local chat

```bash
ollama run llama3.2:3b
```

At the `>>>` prompt, type your request, for example:

```
Explain high blood pressure in plain language for an older adult.
```

Type `/bye` to exit.

### 6. Read the full manual

Open the static site in your browser:

```bash
# macOS / Linux
open site/index.html

# Windows
start site/index.html
```

Or read the Markdown documents in `docs/`, starting with `docs/01-installing-ollama.md`.

### 7. Run the tests

```bash
npm test
```

## Reading the docs

Start here:

1. docs/01-installing-ollama.md
2. docs/02-picking-models.md
3. docs/03-preparing-patient-materials.md
4. docs/04-safety-privacy.md

## Tests

This project includes offline tests run with Node.js:

```bash
npm test
```

The tests verify the docs exist, contain at least 3000 words total, all local links resolve, the LICENSE copyright line is exact, and the README has a Usage section with copy-paste commands.

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC. See LICENSE.

## About

Dylan Asdale is a registered nurse turned AI author and founder of Asdale Dynamics, LLC (Indiana, formed October 2026). His book *The Massive AI Manual* and hub site dylanasdale.github.io explain AI "like a friend would": plain English, step by step, never condescending.

Credit: Asdale Dynamics, LLC
