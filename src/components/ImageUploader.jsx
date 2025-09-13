// src/components/ImageUploader.jsx

import { useState } from 'react';
import axios from 'axios';

// Komponen ini menerima props agar bisa dinamis
export default function ImageUploader({ title, buttonText, apiEndpoint, downloadFilenamePrefix }) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [processedImageUrl, setProcessedImageUrl] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleFileChange = (event) => {
    setSelectedFile(event.target.files[0]);
    setProcessedImageUrl(null);
    setError(null);
  };

  const handleSubmit = async () => {
    if (!selectedFile) {
      setError('Silakan pilih file gambar terlebih dahulu.');
      return;
    }
    setIsLoading(true);
    setError(null);
    const formData = new FormData();
    formData.append('image', selectedFile);

    try {
      // URL yang dituju adalah gabungan dari alamat server + apiEndpoint
      // Pastikan apiEndpoint adalah string bersih seperti 'resize' atau 'remove-background'
      const response = await axios.post(`http://localhost:5000/api/v1/images/${apiEndpoint}`, formData, {
        responseType: 'blob'
      });
      const imageUrl = URL.createObjectURL(response.data);
      setProcessedImageUrl(imageUrl);
    } catch (err) {
      setError('Gagal memproses gambar. Pastikan backend berjalan dan coba lagi.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto">
      <h1 className="text-3xl font-bold text-center mb-6">{title}</h1>
      
      <div className="bg-slate-800 p-6 rounded-lg shadow-lg flex flex-col items-center gap-4">
        <label htmlFor="file-upload" className="w-full cursor-pointer bg-slate-700 hover:bg-slate-600 text-white font-bold py-3 px-4 rounded-md transition-colors duration-300 text-center truncate">
          {selectedFile ? selectedFile.name : "Pilih Gambar..."}
        </label>
        <input id="file-upload" type="file" onChange={handleFileChange} accept="image/*" className="hidden" />
        
        <button
          onClick={handleSubmit}
          disabled={isLoading || !selectedFile}
          className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2 px-6 rounded-md transition-colors duration-300 disabled:bg-slate-500 disabled:cursor-not-allowed"
        >
          {isLoading ? 'Memproses...' : buttonText}
        </button>
      </div>

      {error && <p className="text-red-400 mt-4 text-center">{error}</p>}

      {processedImageUrl && (
        <div className="mt-8 p-4 bg-slate-800 rounded-lg shadow-lg">
          <h2 className="text-xl font-semibold mb-4 text-center">Hasil Proses:</h2>
          <div className="flex justify-center">
            <img src={processedImageUrl} alt="Processed" className="max-w-full h-auto rounded-md border-2 border-slate-700" />
          </div>
          <div className="text-center mt-4">
            <a
              href={processedImageUrl}
              download={`${downloadFilenamePrefix}-${selectedFile.name}`}
              className="inline-block bg-green-600 hover:bg-green-500 text-white font-bold py-2 px-6 rounded-md transition-colors duration-300"
            >
              Unduh Gambar
            </a>
          </div>
        </div>
      )}
    </div>
  );
}