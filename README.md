# 🔗 CustomLinkMaker

Create custom short links for free! No backend, no registration, no limits. Just pure HTML, CSS, and JavaScript running entirely in your browser.

## Features

✨ **Free Forever**
- Completely free to use and deploy
- No server required, no backend costs

🎯 **Custom Links**
- Create meaningful short links instead of random strings
- Example: `yoursite.com?link=awesome-project`

💾 **Local Storage**
- All links stored securely in your browser's localStorage
- No data sent to external servers
- Full privacy and control

📋 **Easy Management**
- Copy links to clipboard with one click
- View all your created links at a glance
- Delete links you no longer need
- Add descriptions to remember what each link is for

🎨 **QR Codes**
- Automatically generates QR codes for each link
- Perfect for printing or sharing

🌓 **Dark Mode**
- Built-in dark mode with system preference detection
- Easy on the eyes at any time of day

📱 **Mobile Friendly**
- Fully responsive design
- Works great on phones, tablets, and desktops

## How to Use

### Creating Links

1. **Enter the URL**: Paste the long URL you want to shorten
2. **Choose a Custom Name**: Pick a memorable name/slug for your link
3. **Add Description** (optional): Add a note about what the link is for
4. **Click "Create Link"**: Your custom link is ready to use!

### Managing Links

- **Copy to Clipboard**: Click the copy button on any link card
- **View QR Code**: Each link has a QR code for easy sharing
- **Delete Link**: Remove links you no longer need
- **Clear All**: Delete all links at once

### Sharing Links

Your custom links use the format:
```
yoursite.com?link=your-custom-name
```

Share these links anywhere:
- Email
- Social media
- QR codes
- Documents

## Deployment on GitHub Pages

### Step 1: Fork or Clone the Repository

```bash
git clone https://github.com/yourusername/CustomLinkMaker.git
cd CustomLinkMaker
```

### Step 2: Push to GitHub

If you forked it, just push your changes. If you cloned it, create a new repository:

```bash
git remote set-origin-url origin https://github.com/yourusername/CustomLinkMaker.git
git push -u origin main
```

### Step 3: Enable GitHub Pages

1. Go to your repository on GitHub
2. Navigate to **Settings** → **Pages**
3. Select **Deploy from a branch**
4. Choose **main** branch and **/ (root)** directory
5. Click **Save**

### Step 4: Update the Base URL

Edit your custom links to match your GitHub Pages URL:

In `index.html`, line showing `customlinkmaker.github.io/`, replace with your actual URL:
```html
<span class="base-url" id="baseUrl">yourusername.github.io/CustomLinkMaker/</span>
```

Your site will be available at:
```
https://yourusername.github.io/CustomLinkMaker/
```

## Self-Hosting

### Local Development

Simply open `index.html` in your browser or use a local server:

```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000

# Node.js (if you have http-server installed)
npx http-server
```

### On Any Web Host

1. Upload `index.html`, `style.css`, and `script.js` to your web host
2. Access the files through your domain
3. Share your custom links!

## Project Structure

```
CustomLinkMaker/
├── index.html           # Main application interface
├── style.css            # Styling and responsive design
├── script.js            # Application logic
├── README.md            # This file
└── .github/
    └── copilot-instructions.md  # Project documentation
```

## Technology Stack

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with CSS variables
- **JavaScript (ES6+)**: Pure vanilla JS, no dependencies
- **QRious.js**: QR code generation (CDN)
- **localStorage**: Client-side data persistence

## Browser Support

Works on all modern browsers:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Key Features Explained

### localStorage Usage

All your links are stored locally in your browser using the Web Storage API. This means:
- ✅ Privacy: Your data stays on your device
- ✅ Speed: No server requests needed
- ✅ Offline: Works even without internet (mostly)
- ⚠️ Limitation: Data is per-device/per-browser

### Link Format

Each custom link follows this format:
```
https://yoursite.com?link=your-custom-name
```

The app detects the `link` parameter and redirects to the original URL automatically.

### QR Code Generation

QR codes are generated using the **QRious** library from CDN. Each link card displays a unique QR code that contains the full custom link URL.

## Customization

### Colors

Edit the CSS variables in `style.css`:

```css
:root {
    --primary-color: #6366f1;
    --primary-dark: #4f46e5;
    --danger-color: #ef4444;
    --success-color: #10b981;
    /* ... more colors ... */
}
```

### Base URL

Update the base URL for your deployment:

```html
<span class="base-url" id="baseUrl">your-domain.com/</span>
```

### Validation Rules

Edit slug validation in `script.js`:

```javascript
validateSlug(event) {
    let value = event.target.value;
    value = value.replace(/[^a-zA-Z0-9\-_]/g, '');
    event.target.value = value;
}
```

## Limitations & Notes

### localStorage Limitations

1. **Per-Browser**: Links are stored in each browser separately (Chrome, Firefox, Safari, etc.)
2. **Per-Device**: Mobile and desktop have separate storage
3. **Size Limit**: ~5-10MB per domain (plenty for thousands of links)
4. **Persistence**: Clearing browser data will delete your links

### Redirect Mechanism

When someone visits your link:
1. App detects the `?link=` parameter
2. Looks up the slug in localStorage
3. Redirects to the original URL
4. Increments click counter (for future analytics)

## Future Enhancement Ideas

- 📊 Analytics dashboard (track clicks)
- 📤 Export/Import links as JSON
- 🌐 Multi-device sync (with user accounts)
- 🔐 Link password protection
- ⏰ Link expiration dates
- 📊 Usage statistics and charts
- 🔗 Link preview before redirect

## Troubleshooting

### Links not working after page refresh

If links disappear after refreshing:
- Check if localStorage is enabled in your browser
- Try using the browser in regular (non-private) mode
- Some browsers clear localStorage in incognito mode

### QR codes not displaying

- Ensure you have internet connection (QR library loads from CDN)
- Check browser console for errors (F12 → Console)
- Try refreshing the page

### Links not being stored

- Verify localStorage is not disabled in browser settings
- Check that you're not in private/incognito mode
- Look for browser warnings about storage quota

## Contributing

Feel free to fork, modify, and deploy your own version!

## License

MIT License - Feel free to use this project for anything!

## Support

If you find bugs or have suggestions, feel free to:
- Open an issue on GitHub
- Create a pull request with improvements
- Share your feedback

---

Made with ❤️ by CustomLinkMaker Contributors

**Enjoy creating custom links! 🚀**
