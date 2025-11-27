import { useState, useEffect } from 'react'
import './App.css'
import Notesdataform from './components/Notesdataform'
import Notesdatalist from './components/Notesdatalist'
import DelModal from './components/DelModal'
import React from 'react'

function App() {

  const [notes, setNotes] = useState(() => {
    return JSON.parse(localStorage.getItem("notes_db") || "[]");
  });

  // delete modal
  const [showModal, setShowModal] = useState(false);
  const [notesDelete, setNotesDelete] = useState(null);

  const handleDelClick = (id) => {
    setShowModal(true);
    setNotesDelete(id);
  };

  const confirmDelete = () => {
    setNotes(notes.filter((item) => item.id !== notesDelete));
    setShowModal(false);
    setNotesDelete(null);
  };

  const cancelDelete = () => {
    setShowModal(false);
    setNotesDelete(null);
  };

  // localstorage
  useEffect(() => {
    localStorage.setItem("notes_db", JSON.stringify(notes));
  }, [notes]);

  // add notes
  function addNote(note) {
    setNotes([
      ...notes,
      {
        id: Date.now(),
        title: note.value,
        desc: note.desc,
      },
    ]);
  }

  return (
    <>
      <div className="flex flex-col items-center mt-6">
        <h1 className="text-4xl font-bold text-black mb-8">Notes app</h1>

        <Notesdataform addNote={addNote} />
        <Notesdatalist notes={notes} delNotes={handleDelClick} />

        {showModal && (
          <DelModal
            onConfirm={confirmDelete}
            onCancel={cancelDelete}
          />
        )}
      </div>
    </>
  )
}

export default App
