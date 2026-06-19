// CustomLinkMaker - Main Application Script

class CustomLinkMaker {
    constructor() {
        this.links = this.loadLinks();
        this.initializeElements();
        this.attachEventListeners();
        this.renderLinks();
        this.initializeDarkMode();
    }

    initializeElements() {
        this.form = document.getElementById('linkForm');
        this.originalUrlInput = document.getElementById('originalUrl');
        this.customSlugInput = document.getElementById('customSlug');
        this.descriptionInput = document.getElementById('description');
        this.linksContainer = document.getElementById('linksContainer');
        this.clearAllBtn = document.getElementById('clearAllBtn');
        this.themeToggle = document.getElementById('themeToggle');
        this.toast = document.getElementById('toast');
    }

    attachEventListeners() {
        this.form.addEventListener('submit', (e) => this.handleCreateLink(e));
        this.clearAllBtn.addEventListener('click', () => this.handleClearAll());
        this.themeToggle.addEventListener('click', () => this.toggleDarkMode());
        this.customSlugInput.addEventListener('input', (e) => this.validateSlug(e));
    }

    validateSlug(event) {
        let value = event.target.value;
        // Remove invalid characters
        value = value.replace(/[^a-zA-Z0-9\-_]/g, '');
        event.target.value = value;
    }

    handleCreateLink(event) {
        event.preventDefault();

        const originalUrl = this.originalUrlInput.value.trim();
        const customSlug = this.customSlugInput.value.trim();
        const description = this.descriptionInput.value.trim();

        // Validate inputs
        if (!originalUrl || !customSlug) {
            this.showToast('Please fill in all required fields', 'error');
            return;
        }

        // Check if slug already exists
        if (this.links.some(link => link.slug === customSlug)) {
            this.showToast('This custom name already exists', 'error');
            return;
        }

        // Validate URL format
        try {
            new URL(originalUrl);
        } catch {
            this.showToast('Please enter a valid URL', 'error');
            return;
        }

        // Create new link
        const newLink = {
            id: Date.now(),
            originalUrl,
            slug: customSlug,
            description,
            created: new Date().toLocaleDateString(),
            clicks: 0
        };

        this.links.push(newLink);
        this.saveLinks();
        this.renderLinks();
        this.form.reset();
        this.showToast(`Link "${customSlug}" created successfully! 🎉`);
    }

    handleCopyLink(slug) {
        const baseUrl = this.getBaseUrl();
        const customLink = `${baseUrl}?link=${encodeURIComponent(slug)}`;
        
        navigator.clipboard.writeText(customLink).then(() => {
            this.showToast('Link copied to clipboard! ✓');
        }).catch(() => {
            this.showToast('Failed to copy link', 'error');
        });
    }

    handleDeleteLink(id) {
        if (confirm('Are you sure you want to delete this link?')) {
            this.links = this.links.filter(link => link.id !== id);
            this.saveLinks();
            this.renderLinks();
            this.showToast('Link deleted');
        }
    }

    handleClearAll() {
        if (confirm('Are you sure you want to delete ALL links? This cannot be undone.')) {
            this.links = [];
            this.saveLinks();
            this.renderLinks();
            this.showToast('All links deleted');
        }
    }

    renderLinks() {
        this.clearAllBtn.style.display = this.links.length > 0 ? 'block' : 'none';

        if (this.links.length === 0) {
            this.linksContainer.innerHTML = `
                <div class="empty-state">
                    <p>📭 No custom links yet</p>
                    <p>Create your first link above to get started!</p>
                </div>
            `;
            return;
        }

        this.linksContainer.innerHTML = this.links.map(link => this.createLinkCard(link)).join('');

        // Attach delete buttons
        document.querySelectorAll('.btn-delete').forEach(btn => {
            btn.addEventListener('click', () => this.handleDeleteLink(parseInt(btn.dataset.id)));
        });

        // Attach copy buttons
        document.querySelectorAll('.btn-copy').forEach(btn => {
            btn.addEventListener('click', () => this.handleCopyLink(btn.dataset.slug));
        });

        // Generate QR codes
        this.generateQRCodes();
    }

    createLinkCard(link) {
        const baseUrl = this.getBaseUrl();
        const customLink = `${baseUrl}?link=${encodeURIComponent(link.slug)}`;
        const shortUrl = `${baseUrl}?link=${link.slug}`;

        return `
            <div class="link-card">
                <div class="link-card-header">
                    <div class="custom-link-display">
                        <span class="link-text" title="${shortUrl}">${shortUrl}</span>
                    </div>
                    <div class="original-url" title="${link.originalUrl}">
                        → ${link.originalUrl}
                    </div>
                    ${link.description ? `<div class="description">"${link.description}"</div>` : ''}
                </div>

                <div class="qr-code" id="qr-${link.id}"></div>

                <div class="card-actions">
                    <button class="btn btn-copy" data-slug="${link.slug}">
                        📋 Copy
                    </button>
                    <button class="btn btn-danger btn-delete" data-id="${link.id}">
                        🗑️ Delete
                    </button>
                </div>

                <div class="card-meta">
                    Created: ${link.created}
                </div>
            </div>
        `;
    }

    generateQRCodes() {
        const baseUrl = this.getBaseUrl();
        
        this.links.forEach(link => {
            const qrContainer = document.getElementById(`qr-${link.id}`);
            if (qrContainer) {
                const customLink = `${baseUrl}?link=${encodeURIComponent(link.slug)}`;
                
                // Clear previous canvas if exists
                qrContainer.innerHTML = '';
                
                // Create canvas for QR code
                const canvas = document.createElement('canvas');
                qrContainer.appendChild(canvas);
                
                // Generate QR code
                new QRious({
                    element: canvas,
                    value: customLink,
                    size: 150,
                    level: 'H',
                    mime: 'image/png'
                });
            }
        });
    }

    getBaseUrl() {
        // For GitHub Pages, adjust the base URL accordingly
        // If running locally, use localhost
        if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
            return `${window.location.protocol}//${window.location.host}${window.location.pathname}`;
        }
        // For GitHub Pages
        return `${window.location.protocol}//${window.location.host}${window.location.pathname}`;
    }

    saveLinks() {
        localStorage.setItem('customLinks', JSON.stringify(this.links));
    }

    loadLinks() {
        const stored = localStorage.getItem('customLinks');
        return stored ? JSON.parse(stored) : [];
    }

    showToast(message, type = 'success') {
        this.toast.textContent = message;
        this.toast.className = `toast show ${type}`;
        
        setTimeout(() => {
            this.toast.classList.remove('show');
        }, 3000);
    }

    initializeDarkMode() {
        // Check for saved preference or system preference
        const isDarkMode = localStorage.getItem('darkMode') === 'true' || 
                          (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
        
        if (isDarkMode) {
            document.body.classList.add('dark-mode');
            this.themeToggle.textContent = '☀️';
        }
    }

    toggleDarkMode() {
        const isDarkMode = document.body.classList.toggle('dark-mode');
        localStorage.setItem('darkMode', isDarkMode);
        this.themeToggle.textContent = isDarkMode ? '☀️' : '🌙';
    }
}

// Handle link redirects
function handleLinkRedirect() {
    const params = new URLSearchParams(window.location.search);
    const linkSlug = params.get('link');

    if (linkSlug) {
        const links = JSON.parse(localStorage.getItem('customLinks') || '[]');
        const targetLink = links.find(link => link.slug === linkSlug);

        if (targetLink) {
            // Update click count
            targetLink.clicks = (targetLink.clicks || 0) + 1;
            const allLinks = links.map(link => 
                link.id === targetLink.id ? targetLink : link
            );
            localStorage.setItem('customLinks', JSON.stringify(allLinks));

            // Redirect to original URL
            window.location.href = targetLink.originalUrl;
        }
    }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Check for redirects first
    handleLinkRedirect();

    // Initialize the app
    new CustomLinkMaker();
});
