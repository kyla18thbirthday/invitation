# Kyla's 18th Birthday Invitation

A responsive pastel birthday invitation website with an envelope-opening animation, countdown, event details, and a Google Forms RSVP button.

## 1. Add your Google Form link

1. Create your RSVP form at https://forms.google.com.
2. Add questions such as:
   - Guest name (Short answer, required)
   - Will you attend? (Multiple choice: Yes / No, required)
   - Message for Kyla (Paragraph, optional)
3. Keep the form to one invited guest per response; do not add a companions question.
4. In Google Forms, click **Send** or **Publish**, then copy the responder link.
5. Open `js/script.js`.
6. Replace the `GOOGLE_FORM_URL` value with your copied responder link.

Example:

```js
const GOOGLE_FORM_URL = "https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform";
```

You can link the form to a Google Sheet from the **Responses** tab in Google Forms.

## 2. Preview locally

Open `index.html` in your browser. For the best development experience, use the VS Code Live Server extension.

## 3. Publish with GitHub Pages

1. Sign in at https://github.com.
2. Create a new **public** repository, for example `kyla-birthday-invitation`.
3. Upload the contents of this folder. Make sure `index.html` is in the repository root (not inside another nested folder).
4. Open the repository's **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select branch `main` and folder `/ (root)`, then click **Save**.
7. Wait for deployment. Your site will be available at:
   `https://YOUR-GITHUB-USERNAME.github.io/kyla-birthday-invitation/`

## Customize

- Event date, time, venue, dress code, and RSVP deadline (January 8, 2027) are in `index.html`.
- Countdown target is in `js/script.js`. It is set to January 22, 2027 at 6:00 PM Philippines time.
- Colors and layout are in `css/style.css`.
- Gift ideas and their sample photos are in the `giftIdeas` section of `index.html`. Replace each image URL in its `<img src="...">` with your own photo URL when ready. The current pictures are temporary examples.
- RSVP link is in `js/script.js`.

## Notes

- GitHub Pages hosts static files; Google Forms handles RSVP collection.
- Anyone with the invitation URL can view the site. Anyone with the Google Form responder link can submit a response, subject to your Google Form settings. Check submissions against your invited guest list; count the “Yes” responses to get your confirmed guest total.
- Do not put passwords, private keys, or sensitive guest information in this public repository.
