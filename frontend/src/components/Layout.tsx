import { Link, Outlet } from 'react-router-dom';

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <header className="shadow-sm border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="text-xl font-bold text-gray-900 hover:text-purple-600 transition-colors">
            🤖 AI Blog
          </Link>
          <nav className="flex items-center gap-6">
            <Link to="/" className="text-sm text-gray-600 hover:text-purple-600 transition-colors">
              Inicio
            </Link>
            <Link
              to="/admin"
              className="text-sm bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors"
            >
              Admin
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-8">
        <Outlet />
      </main>

      <footer className="border-t border-gray-100 py-6 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} AI Blog. Todos los derechos reservados.
      </footer>
    </div>
  );
}
