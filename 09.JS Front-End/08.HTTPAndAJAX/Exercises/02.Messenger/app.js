function attachEvents() {
    const url = 'http://localhost:3030/jsonstore/messenger';

    const messagesTextArea = document.getElementById('messages');
    const [authorRef, messageRef] = document.querySelectorAll('input[type="text"]');
    const btnSend = document.getElementById('submit');
    const btnRefresh = document.getElementById('refresh');

    btnSend.addEventListener('click', onSubmit);
    btnRefresh.addEventListener('click', onRefresh);

    async function onSubmit(e) {
        const author = authorRef.value.trim();
        const content = messageRef.value.trim();

        if (!author || !content) {
            return;
        }

        const options = {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ author, content })
        }

        const response = await fetch(url, options);

        if (!response.ok) {
            throw new Error('Failed to send message');
        }

        authorRef.value = '';
        messageRef.value = '';
    }

    async function onRefresh(e) {
        try {
            const response = await fetch(url);
            const data = await response.json();
            const messages = Object.values(data);
            messagesTextArea.value = "";
            messages.forEach(message => {
                messagesTextArea.value += `${message.author}: ${message.content}\n`
            });
        } catch (error) {
            messagesTextArea.value = "No messages!"
        }
    }
}
attachEvents();