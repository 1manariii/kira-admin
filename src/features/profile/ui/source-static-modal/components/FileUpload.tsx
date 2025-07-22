import React, { useState, useCallback, ChangeEvent } from 'react';
import ExcelIcon from './icons/ExcelIcon';

interface FileUploadProps {
  fileName: string | null;
  setFileName: React.Dispatch<React.SetStateAction<string | null>>;
  onFilesSelected: (files: FileList | null) => void;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFilesSelected, fileName, setFileName }) => {
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setDragActive(false);

      const files = e.dataTransfer.files;
      if (files && files.length > 0) {
        setFileName(files[0].name);
        onFilesSelected(files);
      }
    },
    [onFilesSelected]
  );

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      setFileName(files[0].name);
      onFilesSelected(files);
    }
  };

  return (
    <div
      className={`file-upload ${dragActive ? 'dragging' : ''}`}
      onDragEnter={handleDrag}
      onDragLeave={handleDrag}
      onDragOver={handleDrag}
      onDrop={handleDrop}
    >
      <input
        type="file"
        id="file-upload"
        onChange={handleChange}
        className="file-input"
        style={{ display: 'none' }}
      />
      <ExcelIcon />
      <label htmlFor="file-upload" className="file-label">
        <span className="file-text">
          {fileName ? `Выбран файл: ${fileName}` : <><span>Выберите файл</span> или перетащите сюда</>} <br />
          <span className='file-text-sub'>Формат — Excel. Размер не больше 10 МБ.</span>
        </span>
      </label>
    </div>
  );
};

export default FileUpload;