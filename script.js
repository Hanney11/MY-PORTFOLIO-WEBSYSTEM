document.getElementById("year").textContent = new Date().getFullYear();

const form = document.getElementById("contact-form");

if (form) {
    form.addEventListener("submit", async function (e) {
        e.preventDefault();

        const status = document.getElementById("form-messaging");
        const button = form.querySelector("button");
        status.textContent = "Sending...";
        button.disabled = true;

        try {
            const response = await fetch("https://formsubmit.co/ajax/tundaghanney@gmail.com", {
                method: "POST",
                headers: { "Content-Type": "application/json", "Accept": "application/json" },
                body: JSON.stringify({
                    name: document.getElementById("name").value,
                    email: document.getElementById("email").value,
                    message: document.getElementById("message").value,
                    _subject: "New portfolio message"
                })
            });
            const result = await response.json();

            if (!response.ok || String(result.success) !== "true") {
                throw new Error(result.message);
            }

            status.textContent = "Thank you! Your message was sent.";
            form.reset();
        } catch (error) {
            status.textContent = "Message not sent. Please email me at tundaghanney@gmail.com.";
        }

        button.disabled = false;
    });
}