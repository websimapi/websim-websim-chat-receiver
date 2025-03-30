import { config } from './config.js';

// Function to format timestamp
function formatTimestamp(timestamp) {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

// Function to create and append a message element
function appendMessage(message, sender, timestamp) {
    const messagesContainer = document.getElementById('messages-container');
    
    const messageEl = document.createElement('div');
    messageEl.className = `message ${sender === config.yourName ? 'outgoing' : 'incoming'}`;
    
    const headerEl = document.createElement('div');
    headerEl.className = 'message-header';
    
    const senderEl = document.createElement('span');
    senderEl.className = 'sender';
    senderEl.textContent = sender;
    
    const timeEl = document.createElement('span');
    timeEl.className = 'timestamp';
    timeEl.textContent = formatTimestamp(timestamp);
    
    headerEl.appendChild(senderEl);
    headerEl.appendChild(timeEl);
    
    const contentEl = document.createElement('div');
    contentEl.className = 'message-content';
    contentEl.textContent = message;
    
    messageEl.appendChild(headerEl);
    messageEl.appendChild(contentEl);
    
    messagesContainer.appendChild(messageEl);
    
    // Scroll to the bottom to show the latest message
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Listen for messages from the iframe
window.addEventListener('message', function(event) {
    // Process the message
    const data = event.data;
    
    if (data.type === 'CHAT_MESSAGE') {
        console.log('Received message:', data.message);
        console.log('Sender:', data.sender);
        console.log('Timestamp:', data.timestamp);
        
        // Add the message to our chat display
        appendMessage(data.message, data.sender, data.timestamp);
    }
});

// Initialize with a welcome message
document.addEventListener('DOMContentLoaded', () => {
    const currentTime = new Date().getTime();
    appendMessage(
        "Welcome to the WebSim Chat Receiver! Messages from the iframe will appear here.",
        "System",
        currentTime
    );
});

