function(instance, properties, context) {
    const textContent = properties.text_content || '';
    const wpm = properties.words_per_minute || 200;
    const format = properties.display_format || 'minutes';
    const customFormat = properties.custom_format || '{minutes} min read';
    const showIcon = properties.show_icon !== false;
    const textColor = properties.text_color || '#6b7280';
    const fontSize = properties.font_size || 14;

    // Calculate reading time
    const words = textContent.trim().split(/\s+/).filter(word => word.length > 0);
    const wordCount = words.length;
    const totalSeconds = Math.ceil((wordCount / wpm) * 60);
    const minutes = Math.ceil(wordCount / wpm);

    // Update states
    instance.publishState('reading_time_minutes', minutes);
    instance.publishState('reading_time_seconds', totalSeconds);
    instance.publishState('word_count', wordCount);

    // Format output
    let formattedTime;
    switch(format) {
        case 'short':
            formattedTime = `${minutes} min`;
            break;
        case 'long':
            if (minutes === 0) {
                formattedTime = 'Less than 1 minute read';
            } else if (minutes === 1) {
                formattedTime = '1 minute read';
            } else {
                formattedTime = `${minutes} minutes read`;
            }
            break;
        case 'custom':
            formattedTime = customFormat
                .replace('{minutes}', minutes)
                .replace('{seconds}', totalSeconds)
                .replace('{words}', wordCount);
            break;
        default:
            formattedTime = `${minutes} min read`;
    }

    instance.publishState('formatted_time', formattedTime);

    // Update display
    if (instance.data.text) {
        instance.data.text.textContent = formattedTime;
        instance.data.text.style.color = textColor;
        instance.data.text.style.fontSize = fontSize + 'px';
    }

    if (instance.data.icon) {
        instance.data.icon.style.display = showIcon ? 'flex' : 'none';
        instance.data.icon.style.color = textColor;
    }

    if (instance.data.container) {
        instance.data.container.style.color = textColor;
        instance.data.container.style.fontSize = fontSize + 'px';
    }
}


