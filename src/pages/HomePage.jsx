import { Link } from 'react-router-dom';
import { Scissors, Minimize, WandSparkles } from 'lucide-react'; // Ikon keren! install dgn: npm install lucide-react

const tools = [
  { name: 'Resize Image', path: '/resize', icon: <Minimize size={48} className="text-indigo-400" />, desc: 'Ubah dimensi dan ukuran gambar.' },
  { name: 'Remove Background', path: '/remove-background', icon: <WandSparkles size={48} className="text-pink-400" />, desc: 'Hapus latar belakang dengan AI.' },
  { name: 'Coming Soon', path: '#', icon: <Scissors size={48} className="text-slate-500" />, desc: 'Fitur crop gambar akan datang.' },
];

function HomePage() {
  return (
    <div className="container mx-auto p-8 text-center">
      <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Image Processing, Simplified.</h1>
      <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
        Pilih salah satu alat canggih kami untuk mengubah gambarmu dalam hitungan detik. Cepat, gratis, dan modern.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
        {tools.map((tool) => (
          <Link
            key={tool.name}
            to={tool.path}
            className="bg-slate-800 p-8 rounded-lg shadow-lg hover:bg-slate-700 hover:-translate-y-2 transition-all duration-300 flex flex-col items-center justify-center text-center"
          >
            {tool.icon}
            <h3 className="text-xl font-semibold mt-4">{tool.name}</h3>
            <p className="text-slate-400 mt-2 text-sm">{tool.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
export default HomePage;