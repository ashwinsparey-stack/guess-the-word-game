# Deploying the Guess the Word Game for your event

This is a Vite + React app. It is ready to deploy on Netlify.

## Option A: Netlify with GitHub, recommended

1. Create a new GitHub repository, for example `guess-the-word-game`.
2. Upload all files from this folder into that repository.
3. Go to Netlify and choose **Add new project** > **Import an existing project**.
4. Connect the GitHub repository.
5. Use these build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Deploy the site.
7. Once Netlify gives you a URL, open it and test on your phone.
8. In the app, click **GET QR CODES FOR PRINTING** and screenshot or print the QR codes.

## Option B: Netlify drag-and-drop

1. On your computer, run:

   ```bash
   npm install
   npm run build
   ```

2. This creates a `dist` folder.
3. In Netlify, go to **Add new project** > **Deploy manually**.
4. Drag and drop the `dist` folder.

## QR code behavior

The app already generates three QR codes, one per difficulty level:

- Easy: `#difficulty=easy`
- Medium: `#difficulty=medium`
- Hard: `#difficulty=hard`

After deployment, the QR codes automatically use the live Netlify URL, so generate or screenshot the QR codes from the deployed site, not from your local computer.

## Event checklist

- Test the URL on Wi-Fi and cellular.
- Test each QR code on an iPhone and Android device.
- Make sure players do not need a login.
- Keep a backup short URL ready in case someone has camera scanning issues.
- Print the QR page or display it on a projector.
