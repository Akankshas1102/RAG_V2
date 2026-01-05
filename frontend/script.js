const form = document.getElementById('query-form');
const input = document.getElementById('user-query');
const chatBox = document.getElementById('chat-box');
const spinner = document.getElementById('spinner');
const toggleThemeBtn = document.getElementById('toggle-theme');

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const userText = input.value.trim();
    if (!userText) return;

    appendMessage('user', userText);
    input.value = '';

    // Bot typing...
    const typingMessage = appendMessage('bot', '🤖 typing...');
    spinner.hidden = false;

    try {
        const response = await fetch('http://localhost:5000/query', { // Adjust your URL
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ query: userText }),
        });
        const data = await response.json();
        updateMessage(typingMessage, data.answer);
    } catch (error) {
        updateMessage(typingMessage, "❗ Oops! Something went wrong.");
    } finally {
        spinner.hidden = true;
    }
});

function appendMessage(sender, text) {
    const message = document.createElement('div');
    message.classList.add('message', sender);
    message.innerText = text;
    chatBox.appendChild(message);
    chatBox.scrollTop = chatBox.scrollHeight;
    return message;
}

function updateMessage(element, newText) {
    element.innerText = newText;
}

toggleThemeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    toggleThemeBtn.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
});
