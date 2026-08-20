NOTES STUDIO — RENDER READY

WHAT THIS IS
A real shareable website version of your Notes Studio.

YOUR API KEY IS HIDDEN
The OpenAI API key is used only by the server through:
OPENAI_API_KEY

DO NOT put your real API key inside index.html.

HOW TO PUT IT ONLINE

STEP 1 — GITHUB
1. Go to GitHub.
2. Create a new repository named:
   notes-studio
3. Upload ALL files and folders from this folder:
   public/
   server.js
   package.json
   render.yaml
   .gitignore
   .env.example
   README.txt
4. Commit the files.

STEP 2 — RENDER
1. Go to https://render.com
2. Sign in.
3. Click New +.
4. Choose Blueprint if available, then connect your GitHub repository.
   If Blueprint is not available, choose Web Service.
5. Select your notes-studio repository.

If using Web Service manually:
- Environment: Node
- Build Command: npm install
- Start Command: npm start

STEP 3 — ADD YOUR API KEY
In Render:
Environment -> Add Environment Variable

Key:
OPENAI_API_KEY

Value:
paste your OpenAI API key

Save changes.

STEP 4 — DEPLOY
Click Deploy / Create Web Service.

Render will give you a public URL similar to:
https://notes-studio-xxxx.onrender.com

THAT is the link you send to other people.

IMPORTANT
- Do not upload a .env file containing your real API key to GitHub.
- People using transcription/comparison will use your OpenAI API quota.
- This package is configured for Render.
