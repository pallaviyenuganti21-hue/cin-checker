---
title: "CIN checker project"
date: 2026-12-26
createdAt: "2026-12-26 11:42:45"
updatedAt: "2026-12-26 11:49:30"
exportedAt: "2026-12-26 11:49:52"
messageCount: 16
projectName: ""
model: "claude-sonnet-5-6"
sourceId: "8949dab2-6e98-3a97-b0a9-f77f37c2e6ef"
tags:
  - "Claude"
  - "Obsidian"
url: "https://claude.ai/chat/8949dab2-6e98-3a97-b0a9-f77f37c2e6ef"
---

## You

`id:261226-1142` ^261226-114245

CIN checker
Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.
FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.
Use AI. We expect it. Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.
There is one task. It takes about 3 hours. Send everything from the [Send your work](https://careers.filesure.in/project/send) tab by Saturday, 26 December at 11:59 pm India time.
The task: build a CIN checker
Every Indian company has a 21-character Corporate Identity Number (CIN), for example L17110MH1973PLC019786. Every LLP has an LLPIN, for example AAA-1234. Build a web page where someone pastes a list of CINs and LLPINs, one per line, and gets back what each one means:

* Valid or not (and if not, exactly what is wrong)
* Company or LLP
* Listed or unlisted
* State
* Year of incorporation
* Company type (public, private, one-person company, government company, …)

Research the CIN format yourself. Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).
Design counts as much as the code. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

* How clear and pleasant it is to use, the first time, with no instructions
* Layout, typography, spacing and colour
* How it looks and works on a phone as well as on a laptop
* What it shows when the input is empty, wrong, or very long

What to send

1. Live link to the page. It must open for anyone, without signing in.
2. Code repository. A public GitHub link, with all your code pushed.
3. Your full AI chats. Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats. For Claude Code, Cursor or another editor, export the chat history, put the files in your repository and link to that folder.
4. A video, 10 minutes or less, with your screen, face and voice. Show the page working, explain one design decision you are proud of, walk through the code, and show at least one place the AI got something wrong and how you caught it.

Without the AI chats and the video, the project is not reviewed.
The next round: live, with your AI tools
If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.
What we look at

* Does it work? We’ll paste in tricky numbers.
* Is it well designed? Would a first-time visitor understand it and enjoy it?
* How do you prompt? Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
* Do you understand what you built? Can you explain it simply? can you expain this project

---

## Claude

`id:261226-1142` ^261226-114255

It's a take-home test: **build and publish a web page where someone pastes a list of company ID numbers and sees what each one means.** FileSure wants to see that you can build something useful and well designed with AI, and that you understand it.

**The two kinds of ID**

A **CIN** (company) is 21 characters, and each part tells you something. Take `L17110MH1973PLC019786`:

| Part | Length | Meaning |
|---|---|---|
| `L` | 1 | Listed (`U` = unlisted) |
| `17110` | 5 | Industry code |
| `MH` | 2 | State (Maharashtra) |
| `1973` | 4 | Year of incorporation |
| `PLC` | 3 | Company type (public limited) |
| `019786` | 6 | Registration number |

Common type codes are `PLC` (public), `PTC` (private), `OPC` (one-person company), `GOI` (central government company) and `SGC` (state government company).

An **LLPIN** (LLP) looks like `AAA-1234`: three letters, a hyphen and four digits. It doesn't encode state, year or listing status, so your page shouldn't guess them.

**What the page does**
1. Takes the pasted text and splits it into lines.
2. Decides whether each line looks like a CIN or an LLPIN.
3. Checks each part, and says exactly what's wrong (for example, "state code `XX` doesn't exist").
4. Shows the results clearly on both phone and laptop, including for empty or very long input.

**One point to say in the interview:** "Valid" means the number is correctly formed. It doesn't prove the company exists, which would need a lookup in official records.

**To submit by 11:59 pm tonight:** the live link (test it in a private window), the public GitHub repo, your AI chats (include this one, unedited) and a video of 10 minutes or less.

---

## You

`id:261226-1143` ^261226-114312

how to create this

---

## Claude

`id:261226-1143` ^261226-114323

You can build it with three files and no backend.

**1. Set up** a folder with `index.html` (text box, "Check" button, results area), `style.css` and `script.js`.

**2. Write the checking logic.** Check one part at a time, so you can say exactly what's wrong:

```js
function checkCIN(cin) {
  if (cin.length !== 21)
    return [`Must be 21 characters, but this has ${cin.length}`];

  const errors = [];
  const year = Number(cin.slice(8, 12));

  if (!/^[LU]/.test(cin)) errors.push("1st character must be L or U");
  if (!/^\d{5}$/.test(cin.slice(1, 6))) errors.push("Characters 2-6 must be digits (industry code)");
  if (!STATES[cin.slice(6, 8)]) errors.push(`Unknown state code ${cin.slice(6, 8)}`);
  if (!/^\d{4}$/.test(cin.slice(8, 12)) || year < 1850 || year > new Date().getFullYear())
    errors.push("Characters 9-12 are not a believable year");
  if (!TYPES[cin.slice(12, 15)]) errors.push(`Unknown company type ${cin.slice(12, 15)}`);
  if (!/^\d{6}$/.test(cin.slice(15))) errors.push("Last 6 characters must be digits");

  return errors; // empty means valid format
}
```

`STATES` and `TYPES` are lookup lists you define, such as `{ MH: "Maharashtra" }`. Check them against official sources, and watch for states with more than one code in use (Odisha, Telangana, Uttarakhand, Chhattisgarh). The 1850 cut-off is my own sanity limit, not an official rule. For LLPINs, use `/^[A-Z]{3}-\d{4}$/`.

**3. Read the input.** Split by line, trim spaces, convert to capitals and skip blank lines.

**4. Show results** as a summary table that turns into cards on a phone, with a colour-coded breakdown when a row is tapped.

**5. Test** empty input, lowercase, extra spaces, a 20-character CIN, a wrong state, a future year and 500 lines.

**6. Publish.** Push to a public GitHub repo, then go to Settings → Pages → Deploy from branch → `main`.

Do you already have a version built? If so, paste your code and I'll check it. If not, I can write all three files for you now, and we can go through them so you can explain and change them in the live round.

---

## You

`id:261226-1143` ^261226-114335

ok completed

---

## Claude

`id:261226-1143` ^261226-114339

Great! Before you submit, paste these into your page:

| Input | Should show |
|---|---|
| `L17110MH1973PLC019786` | Valid, listed, Maharashtra, 1973, public |
| `  l17110mh1973plc019786  ` | Same result |
| `L17110MH1973PLC01978` | Invalid: only 20 characters |
| `X17110MH1973PLC019786` | Invalid: 1st character |
| `U72200XX2020PTC123456` | Invalid: state code |
| `U72200KA2099PTC123456` | Invalid: future year |
| `AAA-1234` | Valid format, LLP |
| `AAA1234` | Invalid: missing hyphen (or a clear hint) |
| Empty box | A friendly message |

Send me your live link or code and I'll check it for bugs and design issues. You can also ask me to run a mock live round, where I give you small changes to make, like they will in the interview.

---

## You

`id:261226-1143` ^261226-114345

ok

---

## Claude

`id:261226-1143` ^261226-114346

All the best! You have until 11:59 pm tonight, so try to submit a few hours early in case a link or upload gives trouble.

---

## You

`id:261226-1146` ^261226-114624

We couldn’t find your AI chats as Markdown files. Add a folder named ai-chats to your repository, save each chat in it as a Markdown file (.md) with a chat-export extension, then send again. PDFs and screenshots don’t count

---

## Claude

`id:261226-1146` ^261226-114631

This needs a laptop with Chrome or Edge.

1. **Install an exporter.** In the Chrome Web Store, search "Claude chat export Markdown" (or "ChatGPT export Markdown"). Check its reviews and permissions first, since it can read your chats.
2. **Export every chat** you used for this project, including this one. Open each on claude.ai or chatgpt.com, click the extension and choose **Markdown (.md)**. Don't edit the files or copy chats in by hand.
3. **Name them clearly**, for example `01-planning.md`, `02-code.md`, `03-fixes.md`.
4. **Put them in a folder** called `ai-chats` on your laptop.
5. **Upload it to GitHub.** Open your repository, click **Add file → Upload files**, drag in the whole `ai-chats` folder, then click **Commit changes**.
6. **Check and resend.** Open the folder on GitHub and confirm each file ends in `.md` and shows the full conversation. Then submit again from the Send your work tab.

Your repository is public, so check the files for passwords or access tokens before uploading. If you find one, change or revoke it, and ask FileSure how to handle it rather than quietly editing the chat.

If you used Claude Code, Cursor or another editor, export those chats from there as Markdown too.

---

## You

`id:261226-1148` ^261226-114808

https://chromewebstore.google.com/detail/claude-to-obsidian-markdo/ehacefdknbaacgjcikcpkogkocemcdil is this ok

---

## Claude

`id:261226-1148` ^261226-114814

Yes, it looks reasonable for this. It saves Claude chats as `.md` files, has 4.6 out of 5 from 18 ratings and about 3K users, and was updated December 8, 2026. I only checked its store page, not its code.

- **Privacy:** it declares that it handles personally identifiable information. You can remove it after exporting.
- **Cost:** it offers in-app purchases, so some features may be paid.
- **Export only project chats:** open each one and click **Save**. Avoid **Bulk Save** unless you can select just those chats, or private ones could end up in your public repository.
- **Claude only:** if you used ChatGPT or another tool, export those separately.

After exporting, open each `.md` file and check that the whole conversation is there. Then put the files in your `ai-chats` folder and upload it to GitHub. If it saves images or other files alongside a chat, upload those too.

Sources: [Claude to Obsidian & Markdown Export, Chrome Web Store](https://chromewebstore.google.com/detail/claude-to-obsidian-markdo/ehacefdknbaacgjcikcpkogkocemcdil)

---

## You

`id:261226-1148` ^261226-114852

the extension is added

---

## Claude

`id:261226-1148` ^261226-114855

Now export your chats:

1. Go to claude.ai and **refresh the page** so the extension loads.
2. Open your first project chat.
3. Click the **puzzle-piece icon** at the top right of Chrome, then the extension. You can pin it there.
4. Click **Save** (not Bulk Save). The `.md` file should appear in your **Downloads** folder.
5. Repeat for each project chat. Save this one last, so it includes as much of our conversation as possible.
6. Move the files into a folder named `ai-chats` and upload it to GitHub using **Add file → Upload files**.

If you don't see a Save button or the file looks incomplete, send me a screenshot of what you see (with anything private hidden).

---

## You

`id:261226-1149` ^261226-114927

![1798265966871_image](images/CIN-checker-project/1798265966871_image.webp)

---

## Claude

`id:261226-1149` ^261226-114930

Click **Export this conversation**, the dark button. It will save this chat as a `.md` file, usually in your Downloads folder.

- **Don't use "Custom preview"**, because choosing messages would make the chat incomplete, and FileSure wants it unedited.
- **Skip "Bulk export"**, which is marked PRO.
- **The "5 lifetime exports" limit** appears under Bulk Access, so I can't tell whether it also counts single exports. To be safe, export only your project chats, and each just once.

Since this is the chat that's open now, export your **other project chats first** and come back to this one last.