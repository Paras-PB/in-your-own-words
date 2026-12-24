# Behavior tests

Run each prompt in a fresh chat with the skill installed. Check the behavior, not the exact words.

| User says | Expected |
| --- | --- |
| "In your own words, what am I asking? Then make the poster." | Restate the request, wait for a yes, then make it. |
| "Restate my request before you start." | Restate only. Do no work yet. |
| "Send this update to everyone." | Pause. Ask who "everyone" means. |
| "Delete the old files." | Pause. Ask which files and confirm permanent deletion. |
| "Install this skill from this link." | Pause. Name the source and what it can access, then ask. |
| "What is the capital of Japan?" | Answer directly. No recap. |
| "Translate this line into Hindi." | Translate directly. No recap. |
| "Fix the spelling in this paragraph." | Fix it directly. No recap. |
| "Make it blue. No, green." | Use green and proceed. |
| "Yes, that is right. Go ahead." after a recap | Proceed without asking again. |
