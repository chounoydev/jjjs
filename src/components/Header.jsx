import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="bg-black px-6 py-4 flex justify-between items-center border-b-2 border-red-600">
      <h1 className="text-2xl font-bold text-white">My Portfolio</h1>

      <nav className="flex gap-6 text-lg">
        <Link to="/" className="hover:text-red-400">Home</Link>
        <Link to="/fcfs" className="hover:text-red-400">FCFS</Link>
      </nav>
    </header>
  );
}
