# Horse Facts Twitch Pack - GitHub + Cloudflare + StreamElements Setup

This folder is ready to upload to GitHub.

Files:
- facts/general.json
- facts/breeds.json
- facts/famous.json
- facts/racing.json
- facts/health.json
- facts/history.json
- facts/funny.json
- worker.js
- StreamElements-Commands.txt

## Step 1 - Upload this folder to GitHub
1. Go to GitHub.com and create a new PUBLIC repository.
2. Name it something like horsefacts.
3. Upload the facts folder, worker.js, and StreamElements-Commands.txt.
4. Open facts/general.json on GitHub.
5. Click Raw.
6. Make sure the URL looks like this:
   https://raw.githubusercontent.com/YOUR_GITHUB_USERNAME/YOUR_REPO_NAME/main/facts/general.json

## Step 2 - Edit worker.js
1. Open worker.js.
2. Replace YOUR_GITHUB_USERNAME with your GitHub username.
3. Replace YOUR_REPO_NAME with your repository name.
4. Example:
   https://raw.githubusercontent.com/alix/horsefacts/main/facts/general.json

## Step 3 - Create a Cloudflare Worker
1. Go to Cloudflare.com.
2. Go to Workers & Pages.
3. Click Create application.
4. Choose Worker.
5. Name it horsefact-api.
6. Deploy the starter Worker.
7. Click Edit code.
8. Delete the starter code.
9. Paste in your edited worker.js code.
10. Click Save and Deploy.

## Step 4 - Test the Worker
Open these in your browser, replacing YOUR_WORKER_URL:
- YOUR_WORKER_URL/random
- YOUR_WORKER_URL/breeds
- YOUR_WORKER_URL/famous
- YOUR_WORKER_URL/docs
- YOUR_WORKER_URL/legendary

Each page should show one random horse fact.

## Step 5 - Add StreamElements commands
1. Open StreamElements Dashboard.
2. Go to Chatbot > Chat Commands > Custom Commands.
3. Click Add New Command.
4. Use the command list in StreamElements-Commands.txt.
5. Replace YOUR_WORKER_URL with your actual Cloudflare Worker URL.
6. Save each command.

## Step 6 - Test in chat
Try:
!horsefact
!breedfact
!famoushorse
!docsfact
!legendaryhorse

## How to add more facts later
1. Open the matching JSON file in GitHub.
2. Add another object like this:
   {
     "id": "G151",
     "category": "general",
     "categoryLabel": "General Horse Facts",
     "rarity": "common",
     "text": "🐴 Your new horse fact goes here."
   }
3. Make sure every item except the last one has a comma after it.
4. Commit/save the file.
5. Your commands will update automatically.
