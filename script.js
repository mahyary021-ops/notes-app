let notes = JSON.parse(localStorage.getItem('notes')) || [];

function saveNotes() {
  localStorage.setItem('notes', JSON.stringify(notes));
}

function addNote() {
  const titleInput = document.getElementById('title-input');
  const contentInput = document.getElementById('content-input');
  const title = titleInput.value.trim();
  const content = contentInput.value.trim();

  if (!title && !content) return;

  notes.unshift({
    id: Date.now(),
    title: title || 'Untitled',
    content: content,
    date: new Date().toLocaleString()
  });

  titleInput.value = '';
  contentInput.value = '';
  saveNotes();
  renderNotes();
}

function deleteNote(id) {
  notes = notes.filter(n => n.id !== id);
  saveNotes();
  renderNotes();
}

function renderNotes() {
  const list = document.getElementById('notes-list');
  const emptyMsg = document.getElementById('empty-msg');
  const query = document.getElementById('search-input').value.toLowerCase();

  list.innerHTML = '';

  const filtered = notes.filter(n =>
    n.title.toLowerCase().includes(query) || n.content.toLowerCase().includes(query)
  );

  emptyMsg.style.display = filtered.length === 0 ? 'block' : 'none';

  filtered.forEach(note => {
    const card = document.createElement('div');
    card.className = 'note-card';

    const title = document.createElement('h3');
    title.textContent = note.title;

    const date = document.createElement('div');
    date.className = 'note-date';
    date.textContent = note.date;

    const content = document.createElement('p');
    content.textContent = note.content;

    const delBtn = document.createElement('button');
    delBtn.textContent = 'Delete';
    delBtn.onclick = () => deleteNote(note.id);

    card.appendChild(title);
    card.appendChild(date);
    card.appendChild(content);
    card.appendChild(delBtn);
    list.appendChild(card);
  });
}

renderNotes();
