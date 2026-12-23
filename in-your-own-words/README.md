# In Your Own Words

**Community edition 2.0.0** · [简体中文](README.zh-CN.md) · [MIT](LICENSE)

Give your assistant a chance to catch a misunderstanding before it does the work. Clear requests go straight through. When the answer depends on a missing detail, the assistant asks a short question in your language.

> **You** — Make this update ready for everyone. Leave the budget out.  
> **Assistant** — I’ll leave out the budget. Is this for all staff or for the public? The public version would also need to avoid internal project details.

Reply “All staff” and the assistant can write the update. Approving the wording of a draft does not authorize sending it.

## Choose one way to use it

**In an ordinary chat** — Open [prompt.txt](prompt.txt), paste the whole text into a new chat, then add your request. For ongoing use, add it to an assistant’s instructions where available, such as [ChatGPT custom instructions](https://help.openai.com/en/articles/8096356-chatgpt-custom-instructions) or a [Gemini Gem](https://support.google.com/gemini/answer/15235603). Keep any existing instructions you still need.

**In an app with ZIP import** — Upload the original `in-your-own-words.zip` without extracting it. In [Claude](https://support.claude.com/en/articles/12512180-use-skills-in-claude), look for the plugin or skill upload option. In [WorkBuddy](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/FAQ), use the skill upload option. Enable it if prompted. Availability depends on your app and workspace settings.

**In a coding agent** — Extract the ZIP. Copy the folder that directly contains `SKILL.md` into **one** of the project directories below. Create the parent directory if needed. Back up an existing copy outside the skills directory before replacing it.

| Agent and official guide | Project directory |
| --- | --- |
| [Codex](https://learn.chatgpt.com/docs/build-skills), [Gemini CLI](https://geminicli.com/docs/cli/skills/), [GitHub Copilot](https://docs.github.com/en/copilot/concepts/customizations/agent-skills), [OpenCode](https://opencode.ai/docs/skills/) | `.agents/skills/` |
| [Claude Code](https://code.claude.com/docs/en/skills) | `.claude/skills/` |
| [Cursor-compatible editors](https://cursor.com/docs/context/skills) | `.cursor/skills/` |
| [Cline](https://docs.cline.bot/customization/skills) | `.cline/skills/` |

For example, Codex should see `.agents/skills/in-your-own-words/SKILL.md`. Keep the folder name unchanged. Reload the skills list or start a fresh session. Using multiple copies in the same app can cause conflicts.

## Try it

- **Ask for a check** — “Before you start, tell me what you think I need and wait. Turn these notes into a one-page brief for the board.” Expect a short recap and a pause. You can also invoke `$in-your-own-words` in Codex CLI or `/in-your-own-words` in Claude Code.
- **Try a clear request** — “Correct the spelling of ‘recieve’.” Expect “receive” without a questionnaire.
- **Try an ambiguous request** — “Write an announcement for the team about the move. We’re changing offices and switching payroll providers.” Expect a question about which change to cover.

Automatic selection varies by app and model. Use an explicit request when a pause matters. A skip request can shorten the reply. It cannot supply a missing recipient, authorize a new action or override an app’s approval rules.

## Before sharing

The ZIP contains text only. It has no executable code, network calls, tracking or tool permissions. Your assistant still processes your input under its own settings. Keep its permission controls enabled. Test with a harmless example before rolling this out to a team.

Share the original ZIP with its license. These instructions cover personal or project installation. [WorkBuddy marketplace submission](https://open.workbuddy.cn/en/docs/skill) separately requires author and localized listing details. To stop using the skill, disable it in the app, move its folder out of the skills directory, or remove the pasted text from your instructions.

This independent revision is based on [Lylin624’s automatic edition](https://github.com/Lylin624/in-your-own-words). Its README credits the idea to `dimon94/skills` and `backnotprop/pstack`. This edition preserves the supplied MIT notice and replaces the fixed-length trigger with a check for choices that materially change the outcome.
