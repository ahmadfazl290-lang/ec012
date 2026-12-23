# ئابووری ١٢ — Economy012 V2.0 · Cloud Sync + PWA

وەشانی ٢ · 2026-12-23 · بارکردنی بێ فۆڵدەر بۆ ec012

ناوەڕۆکی فێرکاری، کۆدی FSRS-5، ناسنامەی کارتەکان، دیزاین و ڕێکخستنی PWA ـی وەشانی ١ پارێزراون. تەنها خاڵی هەڵگرتنی داتای پێشوو بە Cloud Sync پەیوەست کراوە و بەشی هەژمار و بنکەداتا زیاد کراون.

## ١. بارکردن — وەشانی بێ فۆڵدەر بۆ چارەسەری هەڵەی assets.directory

1. ZIP ـەکە Extract All بکە. فۆڵدەری دەرهێنراوەکە بکەرەوە؛ ناوەڕۆکی هەموو فایلەکان بە Ctrl+A دیاری بکە. خودی ZIP یان فۆڵدەری دەرەوە بار مەکە.
2. لە https://github.com/ هەمان Repository ـی پەیوەست بە Worker ـی `ec012` بکەرەوە. هیچ پرۆژە یان بنکەداتایەک مەسڕەوە.
3. Add file → Upload files. هەموو ١٢ فایلەکە لە ڕەگی Repository بار بکە، فایلە هاوناوەکان جێگۆڕکێ بکە. هیچ فۆڵدەرێک پێویست نییە. Commit changes لە هەمان production branch (زۆرجار `main`).
4. لە https://dash.cloudflare.com/ بچۆ Workers & Pages → ec012 → Settings → Build/Builds. ئەم ڕێکخستنانە بەکاربهێنە:
   - Build command: `node prepare-assets.cjs` (گرنگ: بەتاڵ مەهێڵەوە)
   - Deploy command: `npx wrangler deploy`
   - Root directory: `/` (ڕەگی Repository)
   - Production branch: هەمان برانچی پێشوو
5. Save بکە و Retry deployment بکە. لە Log ـدا دەبێت `SUCCESS: ec012-deploy-assets prepared (8 files).` ببینیت. فۆڵدەری `ec012-deploy-assets` لە کاتی Build بە خۆکاری دروست دەکرێت؛ خۆت دروستی مەکە.
6. دوای سەرکەوتنی Deploy ناونیشانی HTTPS ـی Worker ـی ec012 بکەرەوە و `/api/health` لە کۆتایی زیاد بکە. ئەگەر `{"ok":true,"version":2}` پیشان درا، Worker و بنکەداتاکە و خشتەکان بەردەستن. ئەمە تەنها پشکنینی سەرەتاییە؛ پشکنینی هەژمار و هەماهەنگی لە هەنگاوی ٣ جێبەجێ بکە.

```text
ec012/                         (ڕەگی Repository)
├── index.html
├── worker.js
├── wrangler.jsonc
├── prepare-assets.cjs
├── manifest.webmanifest
├── sw.js
├── icon-192.png
├── icon-512.png
├── icon-maskable-512.png
├── apple-touch-icon.png
├── _headers
└── README.md
```

پێکهاتەی D1 بە هەمان شێوەی وەشانی پێشوو پارێزراوە. ئەگەر پێشتر database_id ـێکت بە دەستی دیاری کردووە، هەمان ID بپارێزە. لە کاتی Build تەنها ٨ فایلە گشتییەکە دەخرێنە فۆڵدەری Deploy؛ worker.js و wrangler.jsonc بڵاو ناکرێنەوە وەک static assets.

### ئەگەر Cloudflare هەڵەی D1 یان Authorization پیشان دا

Wrangler 4.45.0+ پشتگیری دروستکردنی ئۆتۆماتیکی D1 دەکات. فایلەکە بۆ ئەو شێوازە ڕێکخراوە، بەڵام هەژماری Build ـەکەت دەبێت مۆڵەتی دروستکردنی D1 ـی هەبێت. ئەگەر مۆڵەت نییە یان Deploy سەرکەوتوو نەبوو، Log ـەکە بپشکنە:

- ڕێگای یەکەم: Cloudflare → My Profile → API Tokens؛ مۆڵەتی پێویستی D1 بۆ Build token ڕێک بخە و Deploy دووبارە بکەوە. بۆ ئەوەی مۆڵەتەکان بە سنوورداری دروست بدرێن، ئەگەر دڵنیا نیت وێنەی هەڵەکە بنێرە. هیچ Token یان وشەی نهێنییەک بڵاو مەکەوە.
- ڕێگای دووەم (تەنها ئەگەر بنکەداتای سەرەتایی دروست نەبووە): Cloudflare Dashboard → Storage & Databases → D1 → Create database بە ناوی `ec012-progress`. لە پەڕەی بنکەداتاکە Database ID کۆپی بکە و لە `wrangler.jsonc` بەشی `d1_databases` بەم شێوەیە ڕێک بخە:

```json
"d1_databases": [
  {
    "binding": "DB",
    "database_name": "ec012-progress",
    "database_id": "DATABASE-ID-FROM-YOUR-DASHBOARD"
  }
]
```

- دوای دروستکردنی بنکەداتا و دەستپێکردنی خوێندنی قوتابیان، هەمیشە هەمان D1 database بەکاربهێنە. دروستکردنی بنکەداتای نوێ بە جێی کۆن داتاکانی کۆن بۆ ئەپی نوێ ناگوازێتەوە.
- خشتەکانی D1 لە یەکەم بانگکردنی API خۆکارانە دروست دەکرێن؛ SQL ـی دەستی پێویست نییە.
- ڕێنمایی فەرمی: https://developers.cloudflare.com/changelog/post/2025-10-24-automatic-resource-provisioning/ و https://developers.cloudflare.com/workers/ci-cd/builds/configuration/

## گواستنەوە لە پرۆژەی کۆن بۆ نوێ

- ئەم پاکێجە بۆ هەمان Worker ـی ec012 ڕێکخراوە. تەنها ئەگەر ناونیشان یان بنکەداتاکە بگۆڕیت، داتای کۆن بە خۆکاری ناگوازرێتەوە.
- پێش گۆڕینی ناونیشان، لە پلاتفۆرمی کۆن کۆپی پێشکەوتن دابگرە. پلاتفۆرمی کۆن و بنکەداتاکەی مەسڕەوە. لە پرۆژەی نوێ، هاوردەی کۆپییەکە و هەژمارسازی لە هەژمارێکی تاقیکردنەوەدا پشتڕاست بکەرەوە.
- ئەگەر پێویستت بە هەمان ناونیشان یان داتای هەژمارە کۆنەکان هەیە، پێش بڵاوکردنەوە گواستنەوەی بنکەداتا/ناونیشان بە جیاوازی ڕێک بخە.

## ٢. ڕێنمایی قوتابی

- ئەگەر ناونیشان هەمان ناونیشانی پێشووە، قوتابی هەمان وێبگەڕ بەکاربهێنێت. ئەگەر ناونیشان نوێیە، سەرەتا کۆپی داتای پێشوو هاوردە بکات و گەڕانەوەی داتا پشتڕاست بکاتەوە.
- لە سەرەوە، دوگمەی ئایکۆنی کلاود «هەژمار» → دروستکردنی هەژمار و پاراستنی پێشکەوتن. هەموو داتای پێشوو کە لەم وێبگەڕەدا هەیە هەماهەنگ دەکرێت.
- کۆدی نهێنیی `ECO12-...` ـەکە کۆپی یان دابگرە و لە شوێنێکی پارێزراو هەڵیبگرە. کۆدەکە هەمان کاری وشەی نهێنی دەکات؛ بە هیچ کەسێکی مەدە.
- لە مۆبایل/کۆمپیوتەرێکی تر، دوگمەی هەژمار → چوونە ژوورەوە بە هەمان کۆد. پێشکەوتن، ڕیزبەندی و کاتی پێداچوونەوە، فلاشکاردی دڵخواز، مێژوو، هەڵسەنگاندنەکان و داتای تاقیکردنەوە بە هەمان هەژمار دەگوازنەوە.
- کاتی ئۆفلاین، گۆڕانکاری لەم ئامێرەدا هەڵدەگیرێت. کاتێک ئینتەرنێت هەبێت و ئەپەکە کراوە بێت، هەوڵی هەماهەنگی دەدرێت. پێش گۆڕینی ئامێر دڵنیابە «پێشکەوتن لە کلاود پارێزراوە» پیشان دەدرێت. ئەگەر پێویستە، «هەماهەنگی ئێستا» دابگرە.
- ئەگەر هەمان فلاشکارد لە دوو ئامێر لە یەک کاتدا بە دوو شێوازی جیاواز هەڵسەنگێنرا، ئەپ ئاگاداری دەدات و ڕێگە نادات جیاوازییەکە بەبێ هەڵبژاردن بسڕدرێتەوە. دەتوانیت هەردوو کۆپییەکە دابگریت؛ پاشان لە هەڵبژاردنەکانی «لەم ئامێرەوە» یان «لە کلاودەوە» یەکێک هەڵبژێرە. مێژووی پێداچوونەوەی جیاواز کۆ دەکرێتەوە، بەڵام کاتی داهاتووی هەمان کارتی جیاواز بە یەک ریکۆرد چارەسەر دەکرێت؛ بە شێوەی هەڵسەنگاندنەوەی دووبارەی FSRS حیساب ناکرێتەوە.
- کۆپی تەواوی پێشکەوتن لە هەژمار دابگرە و لە هەمان بەش دەتوانیت بیگەڕێنیتەوە. هاوردە/هەناردەی فلاشکاردی پێشوو هەر ماوە.
- چوونە دەرەوە تەنها دوای هەماهەنگی سەرکەوتوو ڕێگە پێدەدرێت. داتای ناوخۆیی دەسڕێتەوە بەڵام کلاود دەمێنێتەوە. لە ئامێری هاوبەشدا هەژماری خۆت بەجێ مەهێڵە.
- بۆ قوتابییەکی تر، وێبگەڕی جیاواز یان دوای چوونە دەرەوە هەژمارێکی نوێ بەکاربهێنە. یەک هەژمار تەنها بۆ یەک قوتابی.

## ٣. پشکنین پێش بڵاوکردنەوە بۆ قوتابیان

1. هەژمارێکی تاقیکردنەوە لەسەر کۆمپیوتەر دروست بکە؛ کۆدەکە دابگرە.
2. ٣ فلاشکارد هەڵبسەنگێنە؛ دۆخی «لە کلاود پارێزراوە» بپشکنە.
3. لە مۆبایل بە هەمان کۆد بچۆ ژوورەوە. هەمان داتا و کاتی پێداچوونەوە دەبێت پیشان بدرێت.
4. ئینتەرنێت بکوژێنەوە، کارتێک هەڵبسەنگێنە، ئینتەرنێت چالاک بکەرەوە. دۆخی هەماهەنگی و پێشکەوتن لە ئامێری دووەم بپشکنە.
5. کۆپی تەواو دابگرە؛ لە هەژماری تاقیکردنەوەیی چوونە دەرەوە و دووبارە چوونە ژوورەوە تاقی بکەرەوە. تەنها کاتێک سەرکەوتوو بوو بە قوتابیان بدە.

## ٤. دامەزراندنی PWA

- iPhone/iPad: Safari → Share → Add to Home Screen → Open as Web App (ئەگەر هەبوو) → Add.
- Android: Chrome → Menu → Install app یان Add to home screen.
- Windows/Mac/Linux: Chrome/Edge → Install app؛ لە macOS Sonoma یان نوێتر Safari → File → Add to Dock.
- بۆ ئۆفلاین: یەکەم جار بە ئینتەرنێت بکەرەوە و لە دوگمەی دامەزراندن دڵنیابە «ئۆفلاین ئامادەیە». ئەپەکە بۆ کارکردن و هەماهەنگیی کلاود پێویستی بە ناونیشانی HTTPS ـی کارا هەیە.
- ئەگەر وەشانی کۆن هێشتا دەبینیت، لە بەشی دامەزراندن → نوێکردنەوە، یان پەڕەکە لە نوێوە بکەرەوە. داتای براوسەر مەسڕەوە.

## ٥. گرنگ: پاراستن و سنوورەکان

- هەژمار بە کۆدی نهێنیی دروستکراوی ٢٥٦ بیت کار دەکات، نەک ئیمەیڵ. کۆدەکە بە شێوەی hash لە بنکەداتا هەڵدەگیرێت؛ session ـەکان HttpOnly/Secure/SameSite ـن. دەستگەیشتن بە داتای هەژمار بە session ـی هەمان هەژمار سنووردارە. ئەمە هێشتا پێویستی بە پشکنینی ئاسایشی سەربەخۆ پێش بڵاوکردنەوەی فراوان هەیە.
- ئەگەر هەموو ئامێرە چالاکەکان و کۆدی نهێنی ون بن، سیستەمی گەڕاندنەوە بە ئیمەیڵ نییە. کۆدەکە و کۆپی داتا لە شوێنی پارێزراو هەڵبگرە.
- داتای هەماهەنگ نەکراو ئەگەر ئامێر ون بێت، داتای براوسەر بسڕدرێتەوە یان شوێنی هەڵگرتن لەدەست بچێت، دەکرێت ون بێت. هیچ سیستەمێک ناتوانێت ١٠٠٪ لەدەستنەچوونی داتا مسۆگەر بکات.
- ناو، ئیمەیڵ و ژمارەی تەلەفۆن کۆ ناکرێنەوە، بەڵام داتای خوێندن لە D1 ـی خاوەنی هەژماری Cloudflare ـدا هەڵدەگیرێت. ئەمە end-to-end encryption نییە. خاوەنی پلاتفۆرم بەرپرسی پاراستنی هەژماری Cloudflare و زانیارییەکانی قوتابیانە.
- وەشانەکە یەک snapshot ـی داتای هەر هەژمار (تا 1,700,000 bytes) هەڵدەگرێت؛ ئەگەر سنوور تێپەڕی، گۆڕانکارییە نوێیەکان ناوخۆیی دەمێننەوە و ئاگاداری دەدرێت، نەک ئەوەی داتا ببڕدرێتەوە. بۆ بەکارهێنانی فراوان، پێویستە قەبارە، سنووری Cloudflare و تێچوو پشکنرێن. هەژماری خۆڕایی Cloudflare بەکارهێنانی بێسنوور نییە. هێشتا پاراستنی سێرڤەر بەرامبەر هەژمارسازیی زۆری ئۆتۆماتیکی (rate limit/CAPTCHA) زیاد نەکراوە.
- بۆ کۆپی بنکەداتا، Cloudflare D1 Time Travel ـی بەردەست بەکاربهێنە؛ سنووری هەڵگرتن بە پلانی Cloudflare ـەوە دەگۆڕێت. هەمیشە کۆپی داتای قوتابیان بەردەست بێت.
- تاقیکردنەوەی هاوکات لە هەمان هەژمار و هەمان کارت لە دوو ئامێر باشترە دوور بخرێتەوە. ڕیزبەندیی فلاشکاردەکان لە روی ناسنامەی کارتەکانەوە پارێزراوە؛ لە نوێکردنەوەی مەنهەجدا ناسنامەی کارتەکان مەگۆڕە.

## ٦. Technical verification

- New-project edition: only the Wrangler Worker name and README setup/migration instructions were changed; application and test code remain byte-identical to the supplied V2 archive. No live deployment has been performed.

- All original educational data, original CSS and original PWA script preserved exactly. Only original `save()` function extended with cloud notification; new account dialog and client code added. Existing FSRS engine and card IDs are unchanged.
- Node syntax validation passed for all 4 inline scripts, service worker and backend.
- The original local integration test (`node tests/sync-test.mjs`, retained in the development harness, not in this flat upload package) passed against local SQLite-backed D1 adapter and simulated client DOM/IndexedDB: existing progress on account creation, exact restoration in another client, offline reconnect, non-overlapping edits, same-card conflict, sign-out and recovery, account isolation, unauthenticated access, cross-origin POST rejection, and revision-based stale write rejection.
- This is not a real Cloudflare D1 deployment or real-browser test. The attempted browser navigation was blocked by the environment's browser policy. Actual device/PWA behavior, backups/imports, D1 permissions/provisioning, security review, performance, and production deployment remain to be verified. Use section 3 before release to students.
- No Cloudflare/GitHub account changes were made. No production student data was accessed or transferred.


Deploy fix: The original worker.js was moved to the repository root. Wrangler main now points to worker.js, Worker name is ec012, and the local test harness path was adjusted. The educational HTML and all public assets remain byte-for-byte unchanged. Existing D1 bindings, if any, must be preserved; do not create a replacement database for live student data.

### Flat upload fix

- The 8 original public assets and worker.js are byte-for-byte unchanged from ec012-fixed.
- The configuration now uses the generated ./ec012-deploy-assets directory. The build script must be run before deployment (Cloudflare Build command: node prepare-assets.cjs).
- Local build and file equality verification performed from a freshly extracted flat ZIP. No live Cloudflare deployment or database changes were performed.
