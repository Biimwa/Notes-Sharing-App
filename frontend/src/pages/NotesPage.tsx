// src/pages/NotesPage.tsx
import React, { useState, useEffect } from "react";
import { useAuth } from "../hooks/useAuth";
import { notesAPI } from "../services/api";
import type { Note, NoteCreate } from "../types";
import { Button } from "../components/ui/Button.tsx";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Plus, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import "../styles/NotesPage.css"; // import external CSS

export const NotesPage: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [notes, setNotes] = useState<Note[]>([]);
  const [newNote, setNewNote] = useState<NoteCreate>({ title: "", content: "" });
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  // Fetch notes from API
  const fetchNotes = async () => {
    setLoading(true);
    try {
      const data = await notesAPI.getNotes(search);
      setNotes(data);
    } catch (err) {
      console.error("Error fetching notes:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, [search]);

  // Create new note
  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNote.title.trim() || !newNote.content.trim()) return;
    try {
      const created = await notesAPI.createNote(newNote);
      setNotes((prev) => [created, ...prev]);
      setNewNote({ title: "", content: "" });
    } catch (err) {
      console.error("Error creating note:", err);
    }
  };

  // Delete note
  const handleDelete = async (id: string) => {
    try {
      await notesAPI.deleteNote(id);
      setNotes((prev) => prev.filter((note) => note.id !== id));
    } catch (err) {
      console.error("Error deleting note:", err);
    }
  };

  // Logout handler
  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="notes-page">
      <header className="notes-header">
        <h1>{user ? `${user.username}'s Notes` : "My Notes"}</h1>
        <Button onClick={handleLogout} variant="outline" className="logout-btn">
          <LogOut size={16} /> <span>Logout</span>
        </Button>
      </header>

      <form onSubmit={handleCreate} className="note-form">
        <input
          type="text"
          placeholder="Note title"
          value={newNote.title}
          onChange={(e) => setNewNote({ ...newNote, title: e.target.value })}
          className="note-input"
        />
        <textarea
          placeholder="Write your note in Markdown..."
          value={newNote.content}
          onChange={(e) => setNewNote({ ...newNote, content: e.target.value })}
          className="note-textarea"
        />
        <Button type="submit" className="add-btn">
          <Plus size={16} /> <span>Add Note</span>
        </Button>
      </form>

      <div className="search-bar">
        <Search size={18} className="search-icon" />
        <input
          type="text"
          placeholder="Search notes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
      </div>

      <AnimatePresence>
        {loading ? (
          <p className="loading-text">Loading notes...</p>
        ) : notes.length === 0 ? (
          <p className="loading-text">No notes yet. Add one!</p>
        ) : (
          <div className="notes-grid">
            {notes.map((note) => (
              <motion.div
                key={note.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="note-card"
              >
                <h2 className="note-title">{note.title}</h2>
                <ReactMarkdown className="note-content">{note.content}</ReactMarkdown>
                <Button
                  onClick={() => handleDelete(note.id)}
                  variant="destructive"
                  className="delete-btn"
                >
                  Delete
                </Button>
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
