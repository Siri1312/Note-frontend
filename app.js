// simple frontend for http://localhost:8080/api/notes
const API = "http://localhost:8080/api/notes";

const notesEl = document.getElementById("notes");
const emptyEl = document.getElementById("empty");
const addBtn = document.getElementById("addBtn");
const refreshBtn = document.getElementById("refreshBtn");
const newTitle = document.getElementById("newTitle");
const newContent = document.getElementById("newContent");

addBtn.addEventListener("click", addNote);
refreshBtn.addEventListener("click", loadNotes);

loadNotes();

async function loadNotes() {
  notesEl.innerHTML = "<li class='note'>Loading...</li>";
  try {
    const res = await fetch(API);
    if (!res.ok) throw new Error("Fetch failed " + res.status);
    const data = await res.json();
    renderList(data || []);
  } catch (e) {
    console.error(e);
    notesEl.innerHTML = "<li class='note' style='color:#b91c1c'>Error loading notes</li>";
  }
}

function renderList(list) {
  notesEl.innerHTML = "";
  if (!list.length) {
    emptyEl.style.display = "block";
    return;
  }
  emptyEl.style.display = "none";
  list.forEach(n => {
    const li = document.createElement("li");
    li.className = "note";

    const left = document.createElement("div");
    left.className = "left";
    const title = document.createElement("div");
    title.className = "title";
    title.textContent = n.title || "(no title)";
    const content = document.createElement("div");
    content.className = "content";
    content.textContent = n.content || "";
    left.appendChild(title);
    left.appendChild(content);

    const actions = document.createElement("div");
    actions.className = "actions";

    const view = document.createElement("button");
    view.textContent = "View";
    view.onclick = () => viewNote(n);

    const edit = document.createElement("button");
    edit.textContent = "Edit";
    edit.onclick = () => startInlineEdit(li, n);

    const del = document.createElement("button");
    del.textContent = "Delete";
    del.className = "del";
    del.onclick = () => deleteNote(n.id);

    actions.appendChild(view);
    actions.appendChild(edit);
    actions.appendChild(del);

    li.appendChild(left);
    li.appendChild(actions);
    notesEl.appendChild(li);
  });
}

async function addNote() {
  const payload = { title: newTitle.value, content: newContent.value };
  try {
    const res = await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error("Create failed: " + res.status);
    newTitle.value = "";
    newContent.value = "";
    loadNotes();
  } catch (e) {
    console.error(e);
    alert("Create failed - check console");
  }
}

function viewNote(note) {
  alert(`Title: ${note.title}\n\n${note.content}`);
}

// inline edit: replace left area with inputs and Save/Cancel
function startInlineEdit(listItem, note) {
  const left = listItem.querySelector(".left");
  left.innerHTML = "";

  const t = document.createElement("input");
  t.value = note.title || "";
  t.className = "small-input";
  const c = document.createElement("input");
  c.value = note.content || "";
  c.className = "small-input";

  const saveBtn = document.createElement("button");
  saveBtn.textContent = "Save";
  saveBtn.onclick = async () => {
    const payload = { title: t.value, content: c.value };
    try {
      const res = await fetch(`${API}/${note.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error("Update failed: " + res.status);
      loadNotes();
    } catch (e) {
      console.error(e);
      alert("Update failed - check console");
    }
  };

  const cancelBtn = document.createElement("button");
  cancelBtn.textContent = "Cancel";
  cancelBtn.onclick = () => loadNotes();

  left.appendChild(t);
  left.appendChild(c);
  left.appendChild(saveBtn);
  left.appendChild(cancelBtn);
}

async function deleteNote(id) {
  if (!confirm("Delete note?")) return;
  try {
    const res = await fetch(`${API}/${id}`, { method: "DELETE" });
    if (res.status === 204 || res.ok) {
      loadNotes();
    } else {
      const txt = await res.text();
      throw new Error("Delete failed: " + res.status + " " + txt);
    }
  } catch (e) {
    console.error(e);
    alert("Delete failed - check console");
  }
}
