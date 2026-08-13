
async function addNote(){
    const title = document.getElementById("title").value;
    const content = document.getElementById("content").value;
    const response = await fetch("/api/note",{
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            title: title,
            content: content
        })
    });
    const note = await response.json();
    console.log(note);
    loadNotes();
}
    
async function loadNotes() {
    const response = await fetch("/api/note");
    const notes = await response.json();
    const notesContainer = document.getElementById("notes");
    notesContainer.innerHTML = "";
    notes.forEach(note =>{
        notesContainer.innerHTML += `
        <div class="note">
            <h3>${note.title}</h3>
            <p>${note.content}</p>
            <button onclick="deleteNote('${note._id}')">
            Delete
            </button>
        </div>
            `;
    });
}

async function deleteNote(id) {
    await fetch(`/api/notes/${id}`,{
        method: "DELETE"
    });
    loadNotes();
}
loadNotes();