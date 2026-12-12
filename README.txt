SEH quick reference: offline install (about 10 minutes, one time)

1. Make a free account at github.com and create a new public repository, e.g. "seh-naslag".
2. Click "Add file" > "Upload files", drag in ALL files from this folder (index.html, manifest.json, sw.js, both icons), then "Commit changes".
3. Open Settings > Pages. Under "Branch" choose "main" and "/ (root)", then Save.
4. After a minute your app is at https://YOURNAME.github.io/seh-naslag/
5. Open that address ONCE on your phone and once on your laptop while online.
   Android Chrome: menu > "Install app" or "Add to Home screen".
   Laptop Chrome or Edge: install icon in the address bar.
6. After that it opens with no signal.

Updating the app: upload the new files again (replace the old ones). Since version 3 the app fetches the newest files whenever you are online; if it ever looks stale, open it twice.

ADDING NEW CASES (for example by your girlfriend)
Easiest, no GitHub: in the app tap "+ New case" > "Let an AI write it instead" (or "Import cases from AI" at the bottom). Copy the AI prompt, paste it in any AI chat with the presentation at the end, paste the JSON answer back and press Import. The case appears on that phone only. Check the content against the guideline.

Sharing cases with every device through GitHub:
1. In the app tap "Backup and restore" > "Cases for GitHub", then copy the text.
2. On github.com (laptop is easiest) open your repository, click cases.json, click the pencil icon (Edit), select everything, paste the copied text over it, then "Commit changes".
3. After about a minute, open the app while online. The cases show on every device that opens the app, and are saved for offline use.
Her GitHub account needs write access: Settings > Collaborators > Add people. cases.json is public like the rest of the site, so only put reference content in it.

Your own notes and cases live only on each device. Use "Backup and restore" to move notes between phone and laptop.
Do not put patient data in the app.
