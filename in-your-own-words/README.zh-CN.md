# In Your Own Words · 先确认，再动手

**社区修订版 2.0.0** · [English](README.md) · [MIT 许可证](LICENSE)

需求清楚、风险低，助手就直接做。遇到会影响结果的歧义，助手会用你的语言简要说明它的理解，问清关键问题再继续。长消息、口语表达或多步骤任务本身不会触发确认。

> **你**　把这份进展整理一下，给大家看，别提预算。  
> **助手**　我会去掉预算。你说的「大家」是全体员工，还是外部公众？如果对外公开，还需要去掉内部项目细节。

回复「全体员工」后，助手就可以写稿。认可草稿内容不代表授权发送。

## 选一种使用方式

**普通聊天**　打开 [prompt.txt](prompt.txt)，把全文粘贴到新对话中，再写下你的需求。也可以将它加入 [ChatGPT 自定义指令](https://help.openai.com/en/articles/8096356-chatgpt-custom-instructions) 或 [Gemini Gem](https://support.google.com/gemini/answer/15235603) 的指令中。提示词用英文编写，要求助手跟随你的语言回复。保留你原有的其他指令。

**支持 ZIP 导入的应用**　直接上传原始的 `in-your-own-words.zip`，无须解压。[Claude](https://support.claude.com/en/articles/12512180-use-skills-in-claude) 可从插件或技能界面上传。[WorkBuddy](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/FAQ) 可在技能页选择「添加技能」和「上传技能」。根据提示启用。具体功能取决于应用版本和组织设置。

**编程助手**　解压后，把直接包含 `SKILL.md` 的 `in-your-own-words` 文件夹复制到下表中的一个项目目录。没有该目录时可以新建。如已有同名技能，请先备份到技能目录之外。

| 助手与官方说明 | 项目目录 |
| --- | --- |
| [Codex](https://learn.chatgpt.com/docs/build-skills)、[Gemini CLI](https://geminicli.com/docs/cli/skills/)、[GitHub Copilot](https://docs.github.com/en/copilot/concepts/customizations/agent-skills)、[OpenCode](https://opencode.ai/docs/skills/) | `.agents/skills/` |
| [Claude Code](https://code.claude.com/docs/en/skills) | `.claude/skills/` |
| [兼容 Cursor 的编辑器](https://cursor.com/docs/context/skills) | `.cursor/skills/` |
| [Cline](https://docs.cline.bot/customization/skills) | `.cline/skills/` |

例如，Codex 应能找到 `.agents/skills/in-your-own-words/SKILL.md`。保留原文件夹名称，避免重复嵌套。刷新技能列表或新开会话即可试用。同一应用中安装多个副本可能引起冲突。

## 不用暂停的情况

- 问题简单、答案明确时，直接回答。
- 翻译、改错别字、改语法或调整格式时，直接处理。
- 修改很小、可以撤销、目标很清楚时，直接修改。
- 用户已经在本次对话中确认过的清楚需求，不用再问。

另外，安装软件或运行来源不明的代码前，也应先确认：说明要安装或运行什么、来自哪里、能访问什么，等用户明确同意后再继续。

## 试一试

- **明确要求复述**　「先说说你对任务的理解，等我确认。把这些笔记整理成给董事会看的一页简报。」助手应简要复述并等待。在 Codex CLI 中可用 `$in-your-own-words`，在 Claude Code 中可用 `/in-your-own-words`。
- **简单任务**　「把『明添开会』改成正确的写法。」助手应直接给出「明天开会」。
- **有歧义的任务**　「我们下月要搬办公室，也要换工资系统。帮我写一份关于这次变动的内部通知。」助手应确认通知要涵盖哪项变动。

不同应用和模型的自动触发效果会有差异。需要先确认时，请明确提出。「不用复述」可以省去说明，但不能补全未知的收件人、授权新操作或跳过应用要求的审批。

## 分享前须知

压缩包只包含文本，没有可执行程序、网络请求、跟踪代码或工具授权。助手仍会按所在平台的设置处理输入。请保留平台的权限控制，向团队推广前先用无风险的示例测试。

以上说明适用于个人或项目安装。[WorkBuddy 技能市场上架](https://open.workbuddy.cn/en/docs/skill) 另需提供作者及中英文展示信息。停用时，可在应用中关闭技能、把该文件夹移出技能目录，或从自定义指令中移除粘贴的内容。

分发副本时，请保留 [MIT 许可证](LICENSE) 及其中的版权与许可声明。
