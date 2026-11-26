# 3. Preparing Patient-Education Materials Locally

This guide shows a repeatable, offline workflow for turning complex clinical instructions into plain-language handouts your patients can actually use. Everything happens on your computer. No account, no API key, and nothing is uploaded to the internet.

## The workflow at a glance

1. Start with a clean draft of the health information.
2. Ask your local model to rewrite it at a sixth-grade reading level.
3. Review and edit the result yourself. You are the author; the model is only a helper.
4. Add formatting, headings, and a "when to call" section.
5. Save the final handout as a document or PDF on your computer.

## Step 1: Write or gather your source draft

Begin with the information you want to share. This could be a discharge instruction, a medication explanation, a diagnosis overview, or a after-visit summary. Write it in a plain text file or a word processor.

Example source draft (too complex for many patients):

```
Following your laparoscopic cholecystectomy, you may shower 24 hours after
surgery. Pat the incision sites dry; do not rub. Avoid tub baths and swimming
for two weeks. Take acetaminophen or ibuprofen as directed for pain. Call the
office if you develop a fever over 100.4°F, redness spreading from the
incision, or persistent vomiting.
```

Save this as `gallbladder-discharge-source.txt` in a folder dedicated to patient materials, such as `Documents/Patient-Education/`.

## Step 2: Rewrite with your local model

Open a terminal and start your model:

```bash
ollama run llama3.2:3b
```

Paste a prompt like this:

```
You are a helpful writing assistant. Rewrite the following hospital discharge
instruction so an adult with a sixth-grade reading level can understand it.
Use short sentences. Use everyday words. Keep all medical facts and safety
warnings exactly as written. Do not add new medical advice.

[PASTE YOUR SOURCE DRAFT HERE]
```

For the gallbladder example, the model might return:

```
You had gallbladder surgery. You can shower 1 day after surgery. Gently pat
the cuts dry. Do not rub them. Do not take baths or go swimming for 2 weeks.
You can take acetaminophen or ibuprofen for pain, as directed. Call the
office if you have a fever over 100.4°F, redness spreading from the cut, or
vomiting that does not stop.
```

Type `/bye` to exit the chat.

## Reusable prompt template you can copy

Save this template in a text file on your computer so you do not have to retype it each time:

```
You are a helpful writing assistant. Rewrite the following hospital
discharge instruction so an adult with a sixth-grade reading level can
understand it. Use short sentences. Use everyday words. Keep all medical
facts and safety warnings exactly as written. Do not add new medical
advice. Do not invent medication doses, warning signs, or follow-up
instructions.

SOURCE DRAFT:

[PASTE YOUR SOURCE DRAFT HERE]
```

To use it, copy everything above the `SOURCE DRAFT:` line into your chat, paste your draft after `SOURCE DRAFT:`, and send it. If your computer feels slow with `llama3.2:3b`, repeat the same test with `llama3.2:1b` and compare which one you prefer.

## Example: medication instructions

Before (clinician language):

```
Take metformin 500 mg by mouth twice daily with meals. Hold the dose if
you are vomiting or cannot keep fluids down. Contact your provider if you
develop unusual muscle pain, trouble breathing, or severe stomach pain.
```

After (plain language):

```
Take this diabetes pill two times a day with food.
- Morning: take 1 pill with breakfast.
- Evening: take 1 pill with dinner.
- If you are vomiting or cannot keep fluids down, skip the dose until you
  can eat again.
- Call your provider if you have unusual muscle pain, trouble breathing,
  or severe stomach pain.
```

Notice how the "after" version keeps the same safety warnings (vomiting, muscle pain, trouble breathing, stomach pain) but uses short sentences and everyday words.

## Step 3: Review the result yourself

This is the most important step. The model is a drafting helper, not a nurse. Read the model's output and check:

- Are all safety warnings still present?
- Are medication names and doses correct?
- Did the model leave out anything important?
- Did the model add anything that was not in your source?

Edit the text in your word processor until it reads correctly. Never hand a model-generated draft to a patient without reviewing it first.

## Step 4: Format for readability

Patients skim handouts. Make the final version easy to scan:

- Use a clear title at the top.
- Break the text into short sections with headings.
- Use bullet points for steps or warnings.
- Use a readable font size (at least 12 points).
- Leave plenty of white space.

Example structure:

```
# Your Gallbladder Surgery: Going Home Instructions

You can shower 1 day after your surgery.
- Gently pat the cuts dry. Do not rub them.
- Do not take baths or go swimming for 2 weeks.

Pain medicine
- You can take acetaminophen or ibuprofen for pain, as directed.

Call the office if you have:
- A fever over 100.4°F
- Redness spreading from the cut
- Vomiting that does not stop

Questions? Call us at [clinic phone number].
```

Save the final version as both an editable document (`.docx` or `.odt`) and a PDF, so you can edit it later and print it exactly as designed.

## Step 5: Store and share through approved channels

Keep finished handouts in a folder on your computer or on your organization's approved file share. Do not email drafts containing patient details to personal accounts. If you need to share a blank template with colleagues, use your hospital's standard document-sharing process.

## Reading levels: a quick target

Aim for a sixth-grade reading level for general patient handouts. Shorter sentences and common words help. If you are not sure, paste a paragraph into your local model and ask:

```
Is this written at a sixth-grade reading level? If not, make it simpler.
```

Readability tools built into some word processors can also help, but your own review matters most.

## Example: before and after

Before (clinician language):

```
Monitor your incision daily for signs of infection, including erythema,
edema, warmth, or purulent drainage.
```

After (plain language):

```
Look at your cut every day. Call us if you see:
- Redness
- Swelling
- Warmth
- Pus or fluid leaking from the cut
```

## What to avoid

- Never paste real patient names, dates of birth, medical record numbers, or photos into the model chat.
- Never let the model invent medication doses, warning signs, or follow-up instructions.
- Never replace a clinician's explanation with a handout alone. Handouts support conversations; they do not replace them.

## What comes next

You now have a complete offline workflow for patient-education materials. Read the safety and privacy guide to understand the limits of this approach.

*Local link: [4. Safety, Privacy, and Education-Only Use](04-safety-privacy.md)*
