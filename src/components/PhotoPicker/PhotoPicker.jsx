import { useRef } from 'react';
import { Camera, User } from 'lucide-react';
import './PhotoPicker.css';

export default function PhotoPicker({ value, onChange, size = 90 }) {
  const inputRef = useRef();

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file.');
      return;
    }
    // Resize & convert to base64
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX = 300;
        const ratio = Math.min(MAX / img.width, MAX / img.height);
        canvas.width  = img.width  * ratio;
        canvas.height = img.height * ratio;
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        onChange(canvas.toDataURL('image/jpeg', 0.8));
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="photo-picker" style={{ width: size, height: size }}>
      {value ? (
        <img src={value} alt="Profile" className="photo-picker-img" />
      ) : (
        <div className="photo-picker-placeholder">
          <User size={size * 0.45} />
        </div>
      )}
      <button
        type="button"
        className="photo-picker-btn"
        onClick={() => inputRef.current.click()}
        title="Upload photo"
      >
        <Camera size={16} />
      </button>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        style={{ display: 'none' }}
        onChange={handleFile}
      />
    </div>
  );
}
