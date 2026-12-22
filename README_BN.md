# Chicago 1850s — GitHub Render Project

এই রিপোজিটরিতে তোমার দেওয়া WAV voiceover, JSON word-timing এবং `ricks-clips.skill`-এর Remotion + Three.js engine ব্যবহার করে 60.56 সেকেন্ডের vertical animation project প্রস্তুত করা হয়েছে।

## GitHub দিয়ে MP4 render

1. GitHub-এ নতুন **Public বা Private repository** তৈরি করো।
2. এই ZIP extract করে সব ফাইল repository-তে upload/push করো।
3. `main` branch-এ push করলে GitHub Actions নিজে থেকেই render workflow চালাবে। চাইলে **Actions → Render Chicago 1850s animation → Run workflow** থেকেও চালাতে পারো।
4. Workflow শেষ হলে **Artifacts** থেকে `chicago-1850s-animation` download করো। ZIP-এর ভিতরে `chicago-1850s.mp4` থাকবে।

## Render specs

- 1080 × 1920, 30 FPS, H.264 MP4
- Audio: `public/chicago/voice.wav` (original narration; not trimmed or sped up)
- Captions: English, exact supplied word timestamps, 1–3 words per caption
- Scenes: hook, muddy streets, engineer's proposal, coordinated crew, water-glass analogy, hotel lift reveal

## Local preview (optional)

```bash
npm install
npm run gates:chicago
VIDEO=03_chicago npm run render:chicago
```

Windows PowerShell:
```powershell
$env:VIDEO="03_chicago"
npm run render:chicago
```

## Important
GitHub Actions has been configured, but this project has **not yet been rendered in GitHub**. The final MP4 will appear as a workflow artifact after the workflow succeeds. Check the Actions log if any gate reports an issue.
