function(instance, properties) {
    const container = document.createElement('div');
    const showIcon = properties.show_icon !== false;
    const textColor = properties.text_color || '#6b7280';
    const fontSize = properties.font_size || 14;

    container.style.cssText = `
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        gap: 6px;
        color: ${textColor};
        font-size: ${fontSize}px;
    `;

    if (showIcon) {
        const icon = document.createElement('span');
        icon.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>`;
        icon.style.display = 'flex';
        container.appendChild(icon);
    }

    const text = document.createElement('span');
    text.textContent = '5 min read';
    container.appendChild(text);

    instance.canvas.append(container);
}


