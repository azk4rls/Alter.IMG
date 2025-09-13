// src/pages/RemoveBgPage.jsx

import ImageUploader from '../components/ImageUploader';

function RemoveBgPage() {
  return (
    <div className="container mx-auto p-8">
      <ImageUploader 
        title="Hapus Background"
        buttonText="Mulai Hapus Background"
        apiEndpoint="remove-background" // <--- FOKUS DI SINI
        downloadFilenamePrefix="no-bg"
      />
    </div>
  );
}
export default RemoveBgPage;