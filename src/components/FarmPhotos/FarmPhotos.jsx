import { useRef } from 'react';
import { Plus, X, ImagePlus } from 'lucide-react';
import './FarmPhotos.css';

const MAX = 5;

export default function FarmPhotos({ value = [], onChange }) {
  const inputRef = useRef();

  const handleFiles = (e) => {
    const files = Array.from(e.target.files);
    const remaining = MAX - value.length;
    const toProcess = files.slice(0, remaining);

    toProcess.forEach(file => {
      if (!file.type.startsWith('image/')) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const MAX_DIM = 800;
          const ratio = Math.min(MAX_DIM / img.width, MAX_DIM / img.height);
          canvas.width  = img.width  * ratio;
          canvas.height = img.height * ratio;
          canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
          onChange(prev => [...prev, canvas.toDataURL('image/jpeg', 0.75)]);
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    });
    e.target.value = '';
  };

  const remove = (idx) => onChange(prev => prev.filter((_, i) => i !== idx));

  return (
    <div className="farm-photos-section">
      <label className="form-label">
        Farm Photos <span className="text-muted text-sm">({value.length}/{MAX})</span>
      </label>
      <div className="farm-photos-grid">
        {value.map((src, i) => (
          <div key={i} className="farm-photo-item">
            <img src={src} alt={`Farm ${i + 1}`} />
            <button type="button" className="farm-photo-remove" onClick={() => remove(i)}>
              <X size={14} />
            </button>
          </div>
        ))}
        {value.length < MAX && (
          <button
            type="button"
            className="farm-photo-add"
            onClick={() => inputRef.current.click()}
          >
            <ImagePlus size={24} />
            <span>Add Photo</span>
          </button>
        )}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        style={{ display: 'none' }}
        onChange={handleFiles}
      />
    </div>
  );
}
