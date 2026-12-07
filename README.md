# 🪪 বাংলাদেশ কার্ড সমিতি — Fun Card Studio

মজার ও বিনোদনমূলক কার্ড জেনারেটর। রিয়ালিস্টিক কার্ড ডিজাইন (গিলোশ প্যাটার্ন, চিপ, হলোগ্রাম, বারকোড, পেছনের পাশ), PNG ডাউনলোড, প্রিন্ট এবং অ্যাডমিন প্যানেল।

> ⚠️ এটি শুধুই **নভেলটি/ফান কার্ড**। কার্ডে "NOT A GOVERNMENT ID" লেখা থাকে। সরকারি আইডি, জাতীয় প্রতীক বা আসল প্রতিষ্ঠানের লোগোর নকল করবেন না।

## ফোল্ডার স্ট্রাকচার
```
├── index.html          # পাবলিক কার্ড জেনারেটর
├── admin.html          # অ্যাডমিন প্যানেল
├── data/config.json    # ডিফল্ট/ফলব্যাক কনফিগ
├── supabase/setup.sql  # ডাটাবেস + সিকিউরিটি পলিসি
├── assets/             # style.css, card.js (কার্ড আঁকা), app.js
└── .github/workflows/pages.yml   # অটো ডিপ্লয়
```

## ধাপ ১ — কম্পিউটারে চালানো
`index.html` সরাসরি ডাবল-ক্লিক করলে `config.json` লোড হবে না। লোকাল সার্ভার লাগবে:
```bash
cd bangladesh-card-somiti
python3 -m http.server 8000
```
ব্রাউজারে খুলুন: http://localhost:8000 (বিকল্প: VS Code-এর **Live Server** এক্সটেনশন)।

## ধাপ ২ — GitHub-এ আপলোড
1. github.com-এ **New repository** খুলুন (নাম: `bangladesh-card-somiti`, Public)।
2. টার্মিনালে:
```bash
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/bangladesh-card-somiti.git
git push -u origin main
```

## ধাপ ৩ — GitHub Pages দিয়ে লাইভ করা
1. Repo → **Settings → Pages**
2. **Source** = **GitHub Actions** সিলেক্ট করুন।
3. `main`-এ push করলেই workflow চলবে (**Actions** ট্যাবে দেখুন)। ১–২ মিনিট পর সাইট পাবেন:
   `https://YOUR_USERNAME.github.io/bangladesh-card-somiti/`
4. 
## ধাপ ৪ — সিকিউর অ্যাডমিন সেটআপ (Supabase, ফ্রি)
এখন অ্যাডমিন লগইন সত্যিকারের সার্ভার-সাইড অথেন্টিকেশন (Supabase Auth) + ডাটাবেস সিকিউরিটি (RLS) দিয়ে সুরক্ষিত। পাসওয়ার্ড বা হ্যাশ কোডে থাকে না।

1. supabase.com → **New project** (পাসওয়ার্ড সেভ করে রাখুন)।
2. **Authentication → Users → Add user → Create new user**: আপনার ইমেইল ও শক্ত পাসওয়ার্ড দিন, "Auto Confirm" টিক দিন।
3. **Authentication → Sign In / Providers**: **"Allow new users to sign up" বন্ধ করুন** (খুব জরুরি)।
4. **SQL Editor** → `supabase/setup.sql` খুলে `YOUR_EMAIL` বদলে নিজের ইমেইল দিন → **Run**।
5. **Project Settings → API** থেকে **Project URL** ও **anon public key** কপি করে `assets/env.js`-এ বসান:
```js
window.BCS_ENV={url:"https://xxxx.supabase.co",key:"eyJ..."};
```
   ⚠️ শুধু `anon` key বসাবেন; `service_role` key **কখনো** না।
6. commit ও push করুন → সাইট আপডেট হবে।
7. `.../admin.html` → ইমেইল/পাসওয়ার্ডে লগইন → এডিট → **"লাইভ সাইটে সেভ করুন"**। commit লাগবে না, সাথে সাথে সবার জন্য লাইভ।

**কেন সিকিউর:** ডাটাবেসে শুধু আপনার ইমেইলের লগইন করা সেশন লিখতে পারে (RLS policy)। অন্য কেউ admin পেজ খুললেও লগইন ছাড়া কিছুই বদলাতে পারবে না। সাধারণ ভিজিটর শুধু পড়তে পারে।

## ধাপ ৫ — Adsterra বিজ্ঞাপন
1. adsterra.com-এ publisher অ্যাকাউন্ট খুলুন, **Websites → Add** দিয়ে আপনার সাইট URL যোগ করে অ্যাপ্রুভ করান।
2. **Direct Link/Banner** ইত্যাদি থেকে অ্যাড ইউনিট বানান (প্রস্তাবিত: 728×90 টপ, 300×250 নিচে) ও কোড কপি করুন।
3. অ্যাডমিন → **বিজ্ঞাপন** সেকশনে কোড পেস্ট, width/height দিন, **"বিজ্ঞাপন চালু"** টিক দিয়ে সেভ করুন।
4. Social Bar/Popunder কোড "গ্লোবাল স্ক্রিপ্ট" ঘরে দিন (ঐচ্ছিক)।

- ব্যানার আলাদা sandbox iframe-এ চলে, তাই বিজ্ঞাপনের কোড আপনার সাইট নিয়ন্ত্রণ করতে পারে না।
- নিজের বিজ্ঞাপনে ক্লিক করবেন না এবং বিজ্ঞাপন ক্লিকে উৎসাহ দেবেন না — Adsterra ব্যান করতে পারে।
- প্রিন্ট ও PNG-তে বিজ্ঞাপন আসে না।

## নিরাপত্তা চেকলিস্ট
- সাইনআপ বন্ধ আছে কিনা দেখুন, শক্ত পাসওয়ার্ড দিন (admin প্যানেল থেকেই বদলানো যায়)।
- `service_role` key কোথাও রাখবেন না।
- নিয়মিত "config.json ব্যাকআপ" নিন।
- Supabase না বসালে সাইট `data/config.json` থেকে চলবে, কিন্তু অ্যাডমিন লগইন কাজ করবে না।

## কাস্টমাইজ
- কার্ডের ডিজাইন বদলাতে: `assets/card.js` (`front()` ও `back()` ফাংশন)
- রং/লেআউট: `assets/style.css`
- নতুন ক্যাটাগরি: অ্যাডমিন প্যানেল থেকেই

## সমস্যা সমাধান
| সমস্যা | সমাধান |
|---|---|
| "config.json লোড হয়নি" | ফাইল সরাসরি না খুলে `http.server` বা Live Server ব্যবহার করুন |
| বাংলা ফন্ট ভাঙা | ইন্টারনেট চালু আছে কিনা দেখুন (Google Fonts) |
| Pages-এ ৪০৪ | Settings → Pages → Source = GitHub Actions কিনা দেখুন |
| লগইন ব্যর্থ | env.js-এ URL/key ঠিক আছে কিনা, ইউজার Auto Confirm করা কিনা দেখুন |
| সেভে ৪০১/৪০৩ | SQL-এ ইমেইল লগইন ইমেইলের সাথে হুবহু মেলে কিনা দেখুন |
| বিজ্ঞাপন আসছে না | "বিজ্ঞাপন চালু" টিক ও কোড দিয়েছেন কিনা; Adsterra অ্যাপ্রুভাল ও অ্যাড-ব্লকার দেখুন |
