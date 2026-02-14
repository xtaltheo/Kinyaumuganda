# Kinyarwanda Translator - Vercel Deploy

## ✅ ACTUALLY WORKS - Free Forever

This is the REAL solution. Vercel serverless functions bypass CORS and work from any device.

---

## 🚀 Deploy in 5 Minutes

### Step 1: Get Your Tokens

**Hugging Face** (required):
- Go to https://huggingface.co/settings/tokens
- Create token
- Copy it

**Claude API** (optional):
- Go to https://console.anthropic.com/
- Get API key
- Copy it

### Step 2: Deploy to Vercel

1. Go to https://vercel.com/
2. Click "Sign up with GitHub"
3. Import this project
4. Click "Deploy"

Done! You'll get a URL like: `your-app.vercel.app`

---

## 📱 Use on Your Pixel 8

1. Open your Vercel URL in Chrome
2. Enter your HF token & Claude key (they save in browser)
3. Bookmark it or add to home screen
4. Works in ALL GrapheneOS profiles

---

## 🎯 For Sharing

**Share the Vercel app:**
- Give people your URL
- They enter THEIR OWN tokens
- No connection to you

**Share the code:**
- Give them these files
- They deploy their own Vercel app
- Totally separate

---

## 💰 Cost

**Vercel:**
- 100% FREE for personal use
- 100GB bandwidth/month
- Way more than you need

**Hugging Face:**
- FREE unlimited TTS

**Claude API:**
- ~$0.01 per 100 translations

---

## ✨ Why This Works

- **No CORS issues** - Serverless functions run server-side
- **Actually free** - Vercel Hobby is free forever for personal use
- **Works everywhere** - Any device, any browser, any profile
- **Real Kinyarwanda TTS** - DigitalUmuganda model
- **Simple** - Just a URL to bookmark

---

## Files Explained

```
vercel-deploy/
├── api/
│   ├── tts.js         # Proxies HF TTS (bypasses CORS)
│   └── translate.js   # Proxies Claude API
├── index.html         # Frontend
└── vercel.json        # Config
```

The `api/` folder creates serverless functions that Vercel runs.
They proxy the API calls so CORS doesn't block you.

---

## GOS Pixel 8 Instructions

1. Deploy to Vercel → Get URL
2. Open URL in Chrome on Pixel
3. Tap menu → "Add to Home screen"
4. Name it "Kinyarwanda"
5. Icon appears on home screen
6. Works like a native app

**In other profiles:**
- Open same URL
- Add to home screen again
- Each profile saves its own API keys

---

## This is it. This works.

No Termux, no Node.js, no localhost, no bullshit.
Just deploy once, use everywhere, share with anyone.
