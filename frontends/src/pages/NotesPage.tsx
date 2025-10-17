import React, { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { NoteEditor } from '../components/notes/NoteEditor';
import { NoteCard } from '../components/notes/NoteCard';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { notesAPI } from '../services/api';
import { Note, NoteCreate } from '../types';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Plus, LogOut, Moon, Sun, User } from 'lucide-react';

export const NotesPage: React.FC = () => {
  const { user, logout } = useAuth();
  const [notes,