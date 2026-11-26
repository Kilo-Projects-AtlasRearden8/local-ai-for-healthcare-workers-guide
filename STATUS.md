# STATUS

## What was built

A beginner manual for healthcare workers who want to run AI entirely offline: install Ollama, pick private models, and prepare patient-education materials locally. No account, no API keys, no cloud data. Education only — never medical advice. Produced by Asdale Dynamics, LLC.

## Files in this project

| File or folder | Purpose |
|---|---|
| idea.md | Quality-gate idea record with VERDICT: BUILD |
| README.md | Overview, Usage section with copy-paste commands, credit to Asdale Dynamics, LLC |
| LICENSE | MIT License, Copyright (c) 2026 Asdale Dynamics, LLC |
| docs/01-installing-ollama.md | Installing Ollama on Windows, macOS, Linux |
| docs/02-picking-models.md | Choosing a local model for patient-education writing |
| docs/03-preparing-patient-materials.md | Offline workflow for plain-language patient handouts |
| docs/04-safety-privacy.md | Safety, privacy, and education-only use |
| site/index.html | Static HTML landing page |
| site/01-installing-ollama.html | HTML version of doc 1 |
| site/02-picking-models.html | HTML version of doc 2 |
| site/03-preparing-patient-materials.html | HTML version of doc 3 |
| site/04-safety-privacy.html | HTML version of doc 4 |
| site/style.css | Shared stylesheet for the static site |
| package.json | Node project with test script |
| test/validate.js | Offline tests run with `node --test` |
| STATUS.md | This file |

## How to run it

Read the manual:

```bash
# Start with the install guide
open docs/01-installing-ollama.md   # macOS
# or open docs/01-installing-ollama.md in any text editor
```

Open the static website:

```bash
open site/index.html   # macOS
start site/index.html  # Windows
# or double-click site/index.html in your file browser
```

Install Ollama and try a model (copy-paste commands from README Usage section):

```bash
curl -fsSL https://ollama.com/install.sh | sh      # macOS / Linux
ollama --version
ollama pull llama3.2:3b
ollama run llama3.2:3b
```

Windows users: download the Ollama installer from https://ollama.com/download instead of the curl command.

## Verification results

- `npm test` (node --test): 7 tests, 7 pass, 0 fail
- Docs: 4 markdown files, 3068 total words (requirement: 3+ docs, 3000+ words)
- Local links: every `[]()` link in docs resolves to an existing file
- README: has Usage section with copy-paste commands, credits Asdale Dynamics, LLC
- LICENSE: contains exact line "Copyright (c) 2026 Asdale Dynamics, LLC"
- No stubs, TODOs, or placeholder content in docs or README
- No .github/workflows files, no secrets or API keys in any file

## Known gaps

- Ollama itself is not installed in this repo; the user must download it from ollama.com (steps are in the Usage section).
- No desktop chat app (Enchanted/Mellen) is bundled; using the terminal is sufficient and optional apps are mentioned.
- Word-count threshold (3000) passes with 3068 words; keep any future doc edits above the threshold.
- This is education only; a licensed clinician should review any patient-education material before use.
