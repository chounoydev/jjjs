export default function Footer() {
  return (
    <footer className="bg-black py-6 text-center border-t border-red-600">
      <p className="text-gray-400">
        &copy; {new Date().getFullYear()} John Degamo. All rights reserved.
      </p>
    </footer>
  );
}
