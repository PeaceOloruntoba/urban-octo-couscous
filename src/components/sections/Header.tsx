import Button from "../ui/Button";

export default function Header() {
  return (
    <header className="bg-gray-800 text-white p-4 flex items-center justify-between">
      <h1 className="text-2xl font-bold">LenrnTech Fullstack Development</h1>
      <Button text="Get Started" />
      <Button text="Get Insider Access" variant="secondary" />

    </header>
  );
}
