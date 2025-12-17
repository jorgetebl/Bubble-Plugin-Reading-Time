function(instance, context) {
    if (!instance || !instance.canvas) {
        console.error('Reading Time: Invalid instance or canvas');
        return;
    }

    if (!instance.data) {
        instance.data = {};
    }

    // Create container
    const container = document.createElement('div');
    container.className = 'reading-time-container';
    container.style.cssText = `
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        gap: 6px;
    `;

    // Clock icon
    const icon = document.createElement('span');
    icon.className = 'reading-time-icon';
    icon.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>`;
    icon.style.cssText = `
        display: flex;
        align-items: center;
    `;

    // Text element
    const text = document.createElement('span');
    text.className = 'reading-time-text';
    text.textContent = '0 min read';

    container.appendChild(icon);
    container.appendChild(text);
    instance.canvas.append(container);

    instance.data.container = container;
    instance.data.icon = icon;
    instance.data.text = text;
}


