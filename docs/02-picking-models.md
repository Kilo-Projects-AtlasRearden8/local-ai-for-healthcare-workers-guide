# 2. Picking Private Models for Patient-Education Writing

Once Ollama is installed, you need to choose a model. The model is what reads your draft and suggests simpler wording. All models mentioned here run locally on your computer after you download them once.

## Why model choice matters

Not every model is suited to rewriting health information. A very small model may miss important medical details. A very large model may write beautifully but take minutes to respond on an older computer. For patient-education handouts, you want a model that:

- Follows instructions to "write at a sixth-grade reading level"
- Keeps medical facts accurate
- Runs quickly enough that you do not lose your train of thought
- Fits in your computer's memory

## Recommended starting models

| Model | Size | Best for | Rough download |
|---|---|---|---|
| `llama3.2:1b` | Very small | Older computers, quick drafts | ~1 GB |
| `llama3.2:3b` | Small | Everyday patient-education rewrites | ~2 GB |
| `llama3.1:8b` | Medium | More careful, polished writing | ~5 GB |

Start with `llama3.2:3b`. It is a good balance for most computers. If your computer is older or the responses feel slow, switch to `llama3.2:1b`. If you have a newer computer and want more careful wording, try `llama3.1:8b`.

## How to download and run a model

Open a terminal and run:

```bash
ollama pull llama3.2:3b
```

Wait for the download to finish. Then start a chat:

```bash
ollama run llama3.2:3b
```

At the `>>>` prompt, paste this test:

```
Rewrite this discharge instruction for a sixth-grade reading level:
"Take the prescribed antibiotic twice daily with food for seven full days. Do not stop early even if you feel better."
```

Type `/bye` to exit when you are happy with the result.

## How to switch models

You can have several models installed at once. To use a different one:

```bash
ollama run llama3.2:1b
```

Ollama switches instantly; nothing needs to be reinstalled.

To see every model currently on your computer:

```bash
ollama list
```

To remove a model you no longer need:

```bash
ollama rm llama3.2:1b
```

## Matching the model to your computer

| Your computer | Suggested model |
|---|---|
| Older laptop, 8 GB RAM | `llama3.2:1b` |
| Typical office computer, 16 GB RAM | `llama3.2:3b` |
| Newer computer, 16–32 GB RAM | `llama3.1:8b` |

If a model starts but answers slowly or freezes your computer, stop the chat (`/bye`), remove that model, and try a smaller one.

## Where models live

After you download a model, it is stored on your computer's disk in Ollama's folder. It is not in the cloud. You can copy handouts you wrote with the model, but the model itself stays on the machine where you downloaded it.

If you move to a different computer, you install Ollama and download the model again on that computer. Your old computer keeps nothing of yours after you log off.

## What to avoid

- Do not download models from unknown websites. Use `ollama pull` with model names from the Ollama library (ollama.com/library) so you know what you are running.
- Do not paste real patient names, birth dates, medical record numbers, or other identifying details into the chat, even though the model runs locally. Treat drafts as work documents. See the privacy guide for more.

## What comes next

With a model installed, you can start preparing patient-education materials locally. Continue to the writing guide.

*Local link: [3. Preparing Patient-Education Materials](03-preparing-patient-materials.md)*
