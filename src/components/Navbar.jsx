import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="bg-white shadow sticky top-0">
      <div className="max-w-6xl mx-auto flex justify-between px-6 py-4">
        <h1 className="font-bold text-blue-600">Portfolio</h1>

        <nav className="space-x-6">
          <Link to="/" className="hover:text-blue-600">Home</Link>
          <Link to="/projects" className="hover:text-blue-600">Projects</Link>
          <Link to="/contact" className="hover:text-blue-600">Contact</Link>
        </nav>
      </div>
    </header>
  );
}
