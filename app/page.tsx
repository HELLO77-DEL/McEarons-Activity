export default function Home() {
  return (
    <div className="max-w-xs mx-auto bg-white p-6 rounded-lg shadow-md">
      <img src="/THEGOAT.jpg" alt="Profile" className="w-32 h-32 mx-auto rounded-full mb-4" />
      <h1 className="text-2xl font-bold text-center mb-2">Mc Earons D. Galimbas</h1>
      <p className="text-center text-gray-600 mb-4">GREATEST SHOOTER OF ALL TIME 🐐🐐🐐🐐</p>
      <div className="flex justify-center space-x-4">
      <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Facebook</a>
      <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-pink-500 hover:underline" >Instagram</a>
      </div>
    </div>
  );
}