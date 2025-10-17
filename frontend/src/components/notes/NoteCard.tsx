import React from 'react';
import { motion } from 'framer-motion';
import { Trash2, Calendar } from 'lucide-react';
import type { Note } from '../../types';

interface NoteCardProps {
  note: Note;
  onDelete: (id: string) => void;
  deleting?: boolean;
}

export const NoteCard: React.FC<NoteCardProps> = ({ note, onDelete, deleting = false }) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -2 }}
      className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 overflow-hidden"
    >
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white line-clamp-2">
            {note.title}
          </h3>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => onDelete(note.id)}
            disabled={deleting}
            className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors disabled:opacity-50"
          >
            <Trash2 size={16} />
          </motion.button>
        </div>
        
        <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-3">
          <Calendar size={14} className="mr-1" />
          {formatDate(note.created_at)}
        </div>
        
        <p className="text-gray-600 dark:text-gray-300 line-clamp-4 whitespace-pre-wrap">
          {note.content}
        </p>
      </div>
    </motion.div>
  );
};