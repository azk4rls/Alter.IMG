import ImageUploader from '../components/ImageUploader';

function ResizePage() {
  return (
    <div className="container mx-auto p-8">
      <ImageUploader 
        title="Resize Gambar"
        buttonText="Mulai Resize"
        apiEndpoint="resize"
        downloadFilenamePrefix="resized"
      />
    </div>
  );
}
export default ResizePage;