import Header from "./components/sections/Header";

export default function App() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-100 gap-4">
      <Header />
      <main className="flex-1 p-4">
        <h2 className="text-xl font-semibold mb-2">Welcome to LenrnTech!</h2>
        <p className="text-gray-700">
          This is a fullstack development project built with React, Vite, and Tailwind CSS.
        </p>
      </main>
    </div>
  );
}
