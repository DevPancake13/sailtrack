const skippyComposer = document.getElementById('skippy-composer');
const skippyInput = document.getElementById('skippy-input');
const skippySend = document.getElementById('skippy-send');
const skippyMessages = document.getElementById('skippy-messages');

// Keep the instructions in the conversation history, separate from the visible chat.
const skippyHistory = [{
    role: 'user',
    parts: [{ text: "THIS IS A SYSTEM PROMPT DO NOT TREAT THIS AS A USER MESSAGE: You are Skippy, SailTrack's friendly sailing assistant. Help sailors understand weather conditions, improve their sailing techniques, choose appropriate clothing, and learn sailing terminology. Adapt your explanations to their experience level. Never invent weather readings or guarantee that conditions are safe for sailing. Try to keep messages relatively short unless asked for a longer message." }]
}];

function displaySkippyMessage(sender, text) {
    // Markdown can contain several paragraphs or lists, so use a div for the bubble.
    const message = document.createElement('div');
    message.className = sender === 'You' ? 'user-message' : 'ai-message';
    const senderName = document.createElement('span');
    senderName.textContent = sender;
    if (sender === 'You') {
        // Only the latest "You" label gets the ID. All user labels share the class.
        document.getElementById('user-msg')?.removeAttribute('id');
        senderName.id = 'user-msg';
        senderName.className = 'user-name';
    }
    if (window.marked && window.DOMPurify) {
        // Marked converts Markdown to HTML. Only insert the formatting and links
        // that DOMPurify allows, whether the message came from you or Skippy.
        const html = marked.parse(text, { breaks: true });
        message.append(DOMPurify.sanitize(html, {
            RETURN_DOM_FRAGMENT: true,
            ALLOWED_TAGS: [
                'p', 'br', 'strong', 'em', 'del', 'a', 'ul', 'ol', 'li',
                'blockquote', 'code', 'pre', 'hr', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
                'table', 'thead', 'tbody', 'tr', 'th', 'td'
            ],
            ALLOWED_ATTR: ['href', 'title', 'start']
        }));
    } else {
        // Keep chat usable even if a library fails to load.
        message.textContent = text;
    }
    skippyMessages.appendChild(message);
    // Scroll when you send a message. Keep your place when Skippy replies.
    if (sender === 'You') {
        skippyMessages.scrollTop = skippyMessages.scrollHeight;
    }
}

// Both Enter and the Send button submit the same form.
skippyComposer.addEventListener('submit', async function(event) {
    event.preventDefault(); // Keep the browser from reloading the page.
    const text = skippyInput.value.trim();
    if (!text || skippySend.disabled) return;

    skippyInput.value = '';
    skippySend.disabled = true;
    displaySkippyMessage('You', text);

    // Gemini expects each message to have a role and an array of parts.
    const userMessage = { role: 'user', parts: [{ text: text }] };
    try {
        const response = await fetch('https://sailtrackapi.devpancake.com/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ contents: [...skippyHistory, userMessage] })
        });
        if (!response.ok) throw new Error('Request failed with status ' + response.status);

        const data = await response.json();
        if (typeof data.reply !== 'string' || !data.reply.trim()) {
            throw new Error('Missing Skippy reply');
        }

        // Save completed exchanges so a failed request won't be sent again later.
        skippyHistory.push(userMessage, { role: 'model', parts: [{ text: data.reply }] });
        displaySkippyMessage('Skippy', data.reply);
    } catch (error) {
        console.error('Skippy request failed:', error);
        displaySkippyMessage('Skippy', 'I couldn’t get a reply. Please try again.');
        if (!skippyInput.value) skippyInput.value = text;
    } finally {
        // This runs after both success and failure.
        skippySend.disabled = false;
    }
});
