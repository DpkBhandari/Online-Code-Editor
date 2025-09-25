import { CiHome } from "react-icons/ci";
import { useNavigate } from "react-router-dom";

export default function NotFound() {
  document.title = "page not found | online code editor ";
  const navigate = useNavigate();

  return (
    <div className="h-screen w-screen flex flex-col items-center justify-center gap-6">
      <h1 className="text-6xl font-bold">404</h1>
      <p className="text-2xl font-medium">Sorry, we can’t find that page.</p>

      <button
        onClick={() => navigate("/")}
        className="flex items-center gap-4 bg-blue-500 px-6 py-3 text-white rounded-full text-2xl hover:bg-blue-400 transition ease-in-out group"
      >
        Back To Home
        <CiHome className="text-3xl group-hover:animate-bounce" />
      </button>
    </div>
  );
}
