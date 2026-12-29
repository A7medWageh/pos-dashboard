import React, { useEffect, useRef } from 'react';
import Quill from 'quill';
import '@/styles/quill-live.css';

export interface QuillEditorProps {
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
  className?: string;
}

/** Toolbar configured exactly like the live editors (button + picker order). */
const TOOLBAR = [
  ['bold', 'italic', 'underline', 'strike', 'blockquote', 'code-block'],
  [{ header: 1 }, { header: 2 }],
  [{ list: 'ordered' }, { list: 'bullet' }],
  [{ script: 'sub' }, { script: 'super' }],
  [{ indent: '-1' }, { indent: '+1' }],
  [{ direction: 'rtl' }],
  ['link', 'video', 'image'],
  ['clean'],
  [{ size: ['small', false, 'large', 'huge'] }],
  [{ header: [1, 2, 3, 4, 5, 6, false] }],
  [{ color: [] }, { background: [] }],
  [{ font: [] }],
  [{ align: [] }],
];

export const QuillEditor: React.FC<QuillEditorProps> = ({
  value,
  onChange,
  placeholder = 'Type here...',
  className,
}) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const quillRef = useRef<Quill | null>(null);
  const lastHtmlRef = useRef(value);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const editorEl = document.createElement('div');
    host.appendChild(editorEl);

    const quill = new Quill(editorEl, {
      theme: 'snow',
      placeholder,
      modules: { toolbar: TOOLBAR },
    });

    if (value) quill.clipboard.dangerouslyPasteHTML(value);
    lastHtmlRef.current = value;

    quill.on('text-change', () => {
      const html = quill.root.innerHTML;
      lastHtmlRef.current = html;
      onChangeRef.current(html);
    });

    quillRef.current = quill;
    return () => {
      quillRef.current = null;
      host.innerHTML = '';
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const quill = quillRef.current;
    if (!quill || value === lastHtmlRef.current) return;
    lastHtmlRef.current = value;
    quill.clipboard.dangerouslyPasteHTML(value || '');
  }, [value]);

  return <div ref={hostRef} className={`application-quill${className ? ` ${className}` : ''}`} />;
};
