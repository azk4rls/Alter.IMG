import { Outlet, Link } from 'react-router-dom';

function App() {
  return (
    <div className="bg-slate-900 text-white min-h-screen font-sans">
      <header className="p-4 border-b border-slate-700">
        <nav>
          <Link to="/" className="text-2xl font-bold tracking-tight hover:text-indigo-400 transition-colors">
            Alter.IMG
          </Link>
        </nav>
      </header>
      <main>
        {/* Halaman-halaman dari router akan dirender di sini */}
        <Outlet />
      </main>
    </div>
  );
}

export default App;