import { useState } from 'react';
import { X } from 'lucide-react';

const TagInput = ({ value = [], onChange, placeholder = 'Type and press Enter...' }) => {
  const [input, setInput] = useState('');

  const addTag = (rawTag) => {
    const trimmed = rawTag.trim();
    if (trimmed && !value.includes(trimmed)) {
      onChange([...value, trimmed]);
    }
    setInput('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addTag(input);
    } else if (e.key === 'Backspace' && !input && value.length > 0) {
      onChange(value.slice(0, -1));
    }
  };

  const removeTag = (tagToRemove) => {
    onChange(value.filter((tag) => tag !== tagToRemove));
  };

  return (
    <div className="w-full bg-bg-secondary border border-border/70 rounded-lg px-3 py-2 flex flex-wrap items-center gap-2 focus-within:border-emerald transition-colors">
      {value.map((tag) => (
        <span
          key={tag}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-steel text-xs font-medium text-text-primary border border-border/60"
        >
          {tag}
          <button
            type="button"
            onClick={() => removeTag(tag)}
            aria-label={`Remove ${tag}`}
            className="text-text-secondary hover:text-red-400 cursor-pointer"
          >
            <X className="w-3 h-3" />
          </button>
        </span>
      ))}

      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={value.length === 0 ? placeholder : ''}
        className="flex-1 min-w-[140px] bg-transparent text-sm text-text-primary placeholder:text-text-secondary/40 focus:outline-none py-0.5"
      />
    </div>
  );
};

export default TagInput;