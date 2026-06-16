// resources.js
function shareResource(type, fileName) {
    // Logic to simulate resource sharing in the chat
    const messageBox = document.getElementById('live-chat-messages');
    const div = document.createElement('div');
    div.className = 'bubble sent';
    div.innerHTML = `<b>Shared ${type}:</b> ${fileName} <small>(Click to download)</small>`;
    messageBox.appendChild(div);
    messageBox.scrollTop = messageBox.scrollHeight;
}

function triggerResourceUpload() {
    alert("Opening file upload interface for PDF, Slides, Notes, or Assignments...");
}
