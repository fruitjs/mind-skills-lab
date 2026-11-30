# Saving results to a Google Sheet

Brain Lab can send each finished task to a Google Sheet that you own. Sending is off until you complete these steps, and visitors must opt in on the Brain Lab page.

1. Create a new Google Sheet, for example "Mind Skills Lab results".
2. Open **Extensions → Apps Script**, delete the sample code, and paste in the contents of [`apps-script.gs`](apps-script.gs). Save.
3. Click **Deploy → New deployment**, choose the type **Web app**, and set:
   - *Execute as:* **Me**
   - *Who has access:* **Anyone**
4. Click **Deploy**, authorise the script, and copy the **Web app URL** (it ends in `/exec`).
5. Paste that URL into `js/sheet-config.js` as `endpoint`, or send it to Claude to add.

Each row includes an anonymous participant code, the task, time, standardised flag, frame rate, the profile (age, gender, education, handedness, language, device, sleep, colour vision) and the task's scores. Names and emails are never sent.

**Ethics:** if you use this data for research, get approval from your institution's ethics committee first, and add your own information sheet and consent wording.
