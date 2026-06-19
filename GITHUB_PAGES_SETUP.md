# GitHub Pages Deployment Guide

## Quick Setup (5 minutes)

### Option 1: Fork This Repository

1. Click the "Fork" button on GitHub to create your own copy
2. Go to your forked repository **Settings** → **Pages**
3. Under "Build and deployment", select:
   - **Source**: Deploy from a branch
   - **Branch**: main (or master)
   - **Directory**: / (root)
4. Click **Save**

Your app will be available at: `https://yourusername.github.io/CustomLinkMaker/`

### Option 2: Create a New Repository

1. Create a new repository on GitHub
2. Clone it locally:
   ```bash
   git clone https://github.com/yourusername/CustomLinkMaker.git
   cd CustomLinkMaker
   ```

3. Copy all files from this project into your repository:
   - `index.html`
   - `style.css`
   - `script.js`
   - `README.md`
   - `.github/copilot-instructions.md`

4. Push to GitHub:
   ```bash
   git add .
   git commit -m "Initial commit: CustomLinkMaker app"
   git push -u origin main
   ```

5. Enable GitHub Pages:
   - Go to repository **Settings** → **Pages**
   - Select **Deploy from a branch**
   - Choose **main** branch and **/ (root)** directory
   - Click **Save**

Your app will be live at: `https://yourusername.github.io/CustomLinkMaker/`

## File Structure

```
your-repo/
├── index.html                          # Main app interface
├── style.css                           # Styling (responsive + dark mode)
├── script.js                           # JavaScript logic
├── README.md                           # Documentation
└── .github/
    └── copilot-instructions.md         # Project instructions
```

## What's Included

✅ **HTML5 Structure** - Semantic, accessible markup
✅ **Modern CSS3** - Responsive design with dark mode
✅ **Vanilla JavaScript** - No frameworks or build tools needed
✅ **localStorage** - Client-side persistence
✅ **QR Codes** - Generated via QRious.js library
✅ **Mobile Ready** - Works on all devices

## How It Works

1. **Create Links**: Users input a long URL and choose a custom slug
2. **Store Locally**: All links saved in browser's localStorage
3. **Share**: Custom link format: `yoursite.com?link=custom-slug`
4. **Redirect**: When someone visits your custom link, it redirects to the original URL
5. **QR Codes**: Each link gets an auto-generated QR code

## Customization

### Update Base URL for Your Site

Open `index.html` and find this line:
```html
<span class="base-url" id="baseUrl">customlinkmaker.github.io/</span>
```

Change it to your GitHub Pages URL:
```html
<span class="base-url" id="baseUrl">yourusername.github.io/CustomLinkMaker/</span>
```

### Change Colors

Edit the CSS variables in `style.css`:
```css
:root {
    --primary-color: #6366f1;      /* Main color (Indigo) */
    --danger-color: #ef4444;       /* Delete/warning color (Red) */
    --success-color: #10b981;      /* Success color (Green) */
    /* ... more colors ... */
}
```

### Modify Validation Rules

Edit the `validateSlug()` function in `script.js` to allow different characters in custom link names.

## Testing Locally

### Python 3
```bash
python -m http.server 8000
# Visit http://localhost:8000
```

### Python 2
```bash
python -m SimpleHTTPServer 8000
# Visit http://localhost:8000
```

### Node.js (with http-server)
```bash
npm install -g http-server
http-server
# Visit http://localhost:8080
```

### VS Code Live Server Extension
1. Install Live Server extension
2. Right-click `index.html` → "Open with Live Server"

## Browser Support

- ✅ Chrome/Edge 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)
- ✅ All modern browsers with ES6 support

## Important Notes

1. **localStorage Limitations**:
   - Links are stored per browser (not synced across devices)
   - Data persists until user clears browser data
   - Typical limit: 5-10MB per domain

2. **Link Format**:
   - Custom links use URL parameters: `?link=your-slug`
   - No backend required - completely client-side

3. **QR Codes**:
   - Generated using QRious.js library (loaded from CDN)
   - Works offline once the page is loaded

## Deployment Checklist

- [ ] Files copied to repository
- [ ] `index.html` updated with your domain URL
- [ ] Repository pushed to GitHub
- [ ] GitHub Pages enabled in Settings
- [ ] Deploy branch set to `main` and directory set to `/`
- [ ] Site is live at your GitHub Pages URL

## Troubleshooting

**Links disappear after refresh?**
- Check if localStorage is enabled
- Try using regular mode (not private/incognito)
- Check browser console for errors (F12 → Console)

**QR codes not showing?**
- Ensure you have internet connection (library loads from CDN)
- Check browser console for CORS errors
- Try refreshing the page

**Custom links not working?**
- Verify the URL contains `?link=your-slug`
- Check if the link was saved (should appear in the links list)
- Open browser console to see if there are errors

## Support & Contributing

- Found a bug? Open an issue on GitHub
- Want to improve it? Submit a pull request!
- Need help? Check the [README.md](README.md) for more details

## License

MIT - Feel free to use, modify, and deploy!

---

**Enjoy your custom link maker! 🚀**
