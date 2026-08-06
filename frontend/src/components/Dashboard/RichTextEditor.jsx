import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';
import Image from '@tiptap/extension-image';
import Link from '@tiptap/extension-link';
import { Bold, Italic, Heading2, List, Image as ImageIcon, Link as LinkIcon } from 'lucide-react';
import { useEffect } from 'react';

/**
 * Minimal WYSIWYG editor built on TipTap. Controlled via `value` / `onChange`.
 */
export default function RichTextEditor({ value = '', onChange, placeholder = 'Write something…' }) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({ placeholder }),
      Image,
      Link.configure({ openOnClick: false }),
    ],
    content: value,
    onUpdate: ({ editor: e }) => onChange?.(e.getHTML()),
  });

  // Sync external value changes (e.g. when loading for edit)
  useEffect(() => {
    if (editor && value !== editor.getHTML()) {
      editor.commands.setContent(value || '', false);
    }
  }, [value]);

  if (!editor) return null;

  const btn = (action, icon, label) => (
    <button key={label} type="button" onClick={action} title={label} className="p-1.5 rounded hover:bg-gray-200 dark:hover:bg-gray-700">
      {icon}
    </button>
  );

  return (
    <div className="border border-gray-300 dark:border-gray-700 rounded-lg overflow-hidden">
      {/* Toolbar */}
      <div className="flex items-center gap-0.5 px-2 py-1 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
        {btn(() => editor.chain().focus().toggleBold().run(), <Bold className="h-4 w-4" />, 'Bold')}
        {btn(() => editor.chain().focus().toggleHeading({ level: 2 }).run(), <Heading2 className="h-4 w-4" />, 'Heading')}
        {btn(() => editor.chain().focus().toggleBulletList().run(), <List className="h-4 w-4" />, 'List')}
        {btn(() => {
          const url = window.prompt('Image URL');
          if (url) editor.chain().focus().setImage({ src: url }).run();
        }, <ImageIcon className="h-4 w-4" />, 'Image')}
        {btn(() => {
          const url = window.prompt('Link URL');
          if (url) editor.chain().focus().setLink({ href: url }).run();
        }, <LinkIcon className="h-4 w-4" />, 'Link')}
      </div>
      <EditorContent editor={editor} className="prose dark:prose-invert max-w-none p-4 min-h-[200px] bg-white dark:bg-gray-900 text-sm" />
    </div>
  );
}
