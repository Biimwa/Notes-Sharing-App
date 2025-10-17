import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '../ui/Button.tsx';
import { Save, Eye, Edit, X } from 'lucide-react';
import type { NoteCreate } from '../../types';

interface NoteEditorProps {
  note?: NoteCreate;
  onSave: (note: NoteCreate) => Promise<void>;
  onCancel?: () => void;
  loading?: boolean;
}

export const NoteEditor: React.FC<NoteEditorProps> = ({
  note,
  onSave,
  onCancel,
  loading = false,
}) => {
  const [title, setTitle] = useState(note?.title || '');
  const [content, setContent] = useState(note?.content || '');
  const [isPreview, setIsPreview] = useState(false);
  const [errors, setErrors] = useState<{ title?: string }>({});

  const validate = () => {
    const newErrors: { title?: string } = {};
    if (!title.trim()) newErrors.title = 'Title is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validate()) return;
    
    await onSave({ title, content });
    if (!note) {
      setTitle('');
      setContent('');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700"
    >
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            {note ? 'Edit Note' : 'Create New Note'}
          </h2>
          <div className="flex items-center space-x-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setIsPreview(!isPreview)}
              className="flex items-center space-x-2"
            >
              {isPreview ? <Edit size={16} /> : <Eye size={16} />}
              <span>{isPreview ? 'Edit' : 'Preview'}</span>
            </Button>
            {onCancel && (
              <Button
                variant="secondary"
                size="sm"
                onClick={onCancel}
                className="flex items-center space-x-2"
              >
                <X size={16} />
                <span>Cancel</span>
              </Button>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Note title..."
              className="w-full px-3 py-2 text-2xl font-bold border-0 border-b border-gray-200 dark:border-gray-700 focus:outline-none focus:border-blue-500 bg-transparent text-gray-900 dark:text-white placeholder-gray-400"
            />
            {errors.title && (
              <p className="mt-1 text-sm text-red-600">{errors.title}</p>
            )}
          </div>

          <AnimatePresence mode="wait">
            {isPreview ? (
              <motion.div
                key="preview"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="min-h-[400px] p-4 border border-gray-200 dark:border-gray-700 rounded-lg prose dark:prose-invert max-w-none"
              >
                <ReactMarkdown>{content || '*Nothing to preview*'}</ReactMarkdown>
              </motion.div>
            ) : (
              <motion.textarea
                key="editor"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write your note in Markdown..."
                className="w-full min-h-[400px] p-4 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400"
              />
            )}
          </AnimatePresence>

          <div className="flex justify-end">
            <Button
              onClick={handleSave}
              loading={loading}
              className="flex items-center space-x-2"
            >
              <Save size={16} />
              <span>Save Note</span>
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};