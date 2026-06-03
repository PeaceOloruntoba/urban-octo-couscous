interface ButtonProps {
  text: string;
  className?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary";
}

export default function Button({
  text,
  className,
  onClick,
  variant,
}: ButtonProps) {
  return (
    <button
      type="button"
      className={`px-4 py-2 rounded ${
        variant === "primary"
          ? "bg-blue-500 text-white"
          : "bg-gray-300 text-gray-700"
      }
      ${variant === "secondary" && "bg-red-600 text-white"} 
       ${className}`}
      onClick={onClick}
    >
      {text}
    </button>
  );
}
