import { useTheme } from "../../context/ThemeProvider";

const Button = ({ children, onClick, type = "button", className = "" }) => {
  const { theme } = useTheme();

  const themeStyles =
    theme === "light"
      ? "bg-blue-600 text-white hover:bg-blue-700"
      : "bg-yellow-500 text-black hover:bg-yellow-400";

  return (
    <button
      type={type}
      onClick={onClick}
      className={`px-6 py-2 rounded-md transition-colors duration-300 font-medium ${themeStyles} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
