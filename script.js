document.addEventListener("DOMContentLoaded", loadMemories);

function addMemory() {
    const imageInput = document.getElementById("imageInput");
    const captionInput = document.getElementById("captionInput");

    const file = imageInput.files[0];
    const caption = captionInput.value;

    if (!file || caption === "") {
        alert("Please select image and write caption.");
        return;
    }

    const reader = new FileReader();

    reader.onload = function(e) {
        const memory = {
            id: Date.now(),
            image: e.target.result,
            caption: caption,
            date: new Date().toLocaleDateString()
        };

        let memories = JSON.parse(localStorage.getItem("memories")) || [];
        memories.push(memory);
        localStorage.setItem("memories", JSON.stringify(memories));

        displayMemory(memory);
    };

    reader.readAsDataURL(file);

    imageInput.value = "";
    captionInput.value = "";
}

function loadMemories() {
    let memories = JSON.parse(localStorage.getItem("memories")) || [];
    memories.forEach(displayMemory);
}

function displayMemory(memory) {
    const gallery = document.getElementById("gallery");

    const card = document.createElement("div");
    card.classList.add("memory-card");

    card.innerHTML = `
        <img src="${memory.image}">
        <div class="card-content">
            <div class="caption">${memory.caption}</div>
            <div class="date">${memory.date}</div>
            <button class="delete-btn" onclick="deleteMemory(${memory.id})">Delete</button>
        </div>
    `;

    gallery.appendChild(card);
}

function deleteMemory(id) {
    let memories = JSON.parse(localStorage.getItem("memories")) || [];
    memories = memories.filter(memory => memory.id !== id);
    localStorage.setItem("memories", JSON.stringify(memories));
    location.reload();
}
