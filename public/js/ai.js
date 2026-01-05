const form = document.getElementById("aiForm");
const chatBox = document.getElementById("chatBox");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = new FormData(form);
  const data = Object.fromEntries(formData.entries());

  // User message
  const userMsg = document.createElement("div");
  userMsg.className = "user-msg";
  userMsg.innerText = `Waste: ${data.wasteType}, ${data.subCategory}, Qty: ${data.quantity}`;
  chatBox.appendChild(userMsg);

  // AI thinking
  const thinking = document.createElement("div");
  thinking.className = "ai-msg";
  thinking.innerText = "Thinking...";
  chatBox.appendChild(thinking);
  chatBox.scrollTop = chatBox.scrollHeight;

  try {
    // Make sure this endpoint matches your route
    const res = await fetch("/ai/suggest", { // Or "/api/generate" depending on your setup
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        wasteType: data.wasteType,
        subCategory: data.subCategory,
        quantity: data.quantity
      })
    });

    const result = await res.json();

    // Clear Thinking...
    thinking.innerHTML = "";

    if (!result.success) {
      const errorMsg = document.createElement("div");
      errorMsg.innerHTML = result.suggestion || "Error generating suggestion.";
      thinking.appendChild(errorMsg);
      return;
    }

    // Split the suggestion by new lines
    const lines = result.suggestion.split("\n");
    let index = 0;

    function typeLine() {
      if (index < lines.length) {
        const line = document.createElement("div");
        line.innerHTML = lines[index] === "" ? "<br>" : lines[index];
        thinking.appendChild(line);
        chatBox.scrollTop = chatBox.scrollHeight;
        index++;
        setTimeout(typeLine, 150); // Slightly faster typing
      }
    }

    typeLine();

  } catch (err) {
    thinking.innerText = "Error connecting to server. Please try again.";
    console.error("Fetch error:", err);
  }
});