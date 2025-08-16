const form = document.getElementById('noteForm');
const input = document.getElementById('noteInput');
const notesList = document.getElementById('notes');
const error = document.getElementById('error');
const clearAllBtn = document.getElementById('clearAll');

const STORAGE_KEY = 'notes';

function loadNotes() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}
function saveNotes(notes) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
}

function renderNotes() {
  notesList.innerHTML = '';
  const notes = loadNotes();
  notes.forEach((note, index) => {
    const li = document.createElement('li');
    li.textContent = note;
    const delBtn = document.createElement('button');
    delBtn.textContent = 'Delete';
    delBtn.onclick = () => {
      notes.splice(index, 1);
      saveNotes(notes);
      renderNotes();
    };
    li.appendChild(delBtn);
    notesList.appendChild(li);
  });
}

form.addEventListener('submit', e => {
  e.preventDefault();
  error.textContent = '';
  try {
    const text = input.value.trim();
    if (text.length < 3) throw new Error('Note too short (min 3 chars)');
    if (!/^[A-Za-z0-9 ]+$/.test(text)) throw new Error('Only letters, numbers, spaces allowed');
    const notes = loadNotes();
    notes.push(text);
    saveNotes(notes);
    renderNotes();
    input.value = '';
  } catch (err) {
    error.textContent = err.message;
  }
});

clearAllBtn.addEventListener('click', () => {
  if (confirm('Clear all notes?')) {
    localStorage.removeItem(STORAGE_KEY);
    renderNotes();
  }
});

renderNotes();