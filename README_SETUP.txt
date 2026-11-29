SCI-MIND AI — REDESIGNED APP + REAL AI BACKEND SETUP
===================================================

IMPORTANT
This app is designed to connect to Gemini through a Cloudflare Worker.
The frontend is NOT connected until you deploy worker.js, add the Gemini API key
as a Cloudflare Secret, and enter your Worker URL in the app.
Never put your Gemini API key in app.js, index.html, GitHub, or a public file.

PART A — UPDATE GITHUB PAGES FRONTEND
1. Extract this ZIP.
2. In your existing GitHub repository, replace index.html, style.css, app.js,
   manifest.json and sw.js with the files from this folder.
3. Commit the changes.
4. Keep GitHub Pages set to main / (root).

PART B — CREATE THE AI BACKEND (Cloudflare Workers)
An adult/parent can help with account setup and API-key handling.
1. Create/sign in to a Cloudflare account and open Workers & Pages.
2. Create a Worker (Hello World is fine), name it sci-mind-ai.
3. Open Edit code / Quick edit, replace the sample code with worker.js contents.
4. Deploy.
5. Open Worker Settings > Variables and Secrets.
6. Add a Secret named GEMINI_API_KEY. Paste your Gemini API key as the secret value.
   Do not paste it into GitHub or share it in chat.
7. Save/deploy the Worker again.
8. Copy the Worker URL, like https://sci-mind-ai.YOUR-SUBDOMAIN.workers.dev

PART C — CONNECT THE WEBSITE
1. Open your GitHub Pages website.
2. Click AI Tutor.
3. On first request, paste the Cloudflare Worker URL (not the API key).
4. The app saves that URL in this browser. Ask a test question.
5. Try Visual Classroom and Board Exam Centre too.

FREE / USAGE NOTES
- Gemini API currently offers a free tier for selected models, subject to quotas,
  model availability, region and Google's terms. It is not unlimited.
- Cloudflare Workers has a Free plan with request/CPU limits. Check current limits.
- Free tier availability and quotas can change. Avoid enabling billing or paid upgrades.
- Google states free-tier submitted content may be used to improve its products;
  do not send private/personal/sensitive information.
- A real AI backend is now included, but it is only live after the setup above.
- Speech uses browser/device text-to-speech; voice options depend on the device.
- Visual Classroom generates a storyboard with visual directions, not an MP4 video.
- AI-generated practice questions are not official CBSE PYQs.
- The app's subject/topic lists are starter navigation, not a fully verified exhaustive
  syllabus or complete prewritten textbook. Check current CBSE curriculum and NCERT books.

TROUBLESHOOTING
- "GEMINI_API_KEY secret is missing": add the Worker Secret exactly with that name.
- 404: ensure Worker URL is correct and app calls /chat automatically.
- CORS/network error: confirm Worker deployment completed and use the workers.dev URL.
- API error/quota: free-tier limits may have been reached or model access may differ.
