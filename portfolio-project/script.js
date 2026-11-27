
// Open and Close Chatbot
function toggleChat() {
    const chatWindow = document.getElementById("chatWindow");

    if (chatWindow.style.display === "block") {
        chatWindow.style.display = "none";
    } else {
        chatWindow.style.display = "block";
        document.getElementById("userMessage").focus();
    }
}

// Send Message
function sendMessage() {

    const input = document.getElementById("userMessage");
    const message = input.value.trim();

    if (message === "") {
        alert("Please type a message!");
        return;
    }

    const chatMessages = document.getElementById("chatMessages");

    // User Message
    const userDiv = document.createElement("div");
    userDiv.className = "user-message";
    userDiv.textContent = message;

    chatMessages.appendChild(userDiv);

    input.value = "";

    // Demo Bot Reply
    setTimeout(function () {

        const botDiv = document.createElement("div");
        botDiv.className = "bot-message";

        botDiv.textContent =
            "Thank you for your message! Our AI Assistant is ready for API connection.";

        chatMessages.appendChild(botDiv);

        chatMessages.scrollTop = chatMessages.scrollHeight;

    }, 500);

    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Enter key to send message
document.addEventListener("DOMContentLoaded", function () {

    const input = document.getElementById("userMessage");

    input.addEventListener("keypress", function(event) {
        if (event.key === "Enter") {
            sendMessage();
        }
    });

});
