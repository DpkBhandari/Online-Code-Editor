import { FaRegCopyright } from "react-icons/fa";
import { Link } from "react-router-dom";
export default function Footer() {
  return (
    <footer className="w-full flex items-center justify-center p-4 text-xl bg-gray-100">
      <h2 className="flex items-center gap-2">
        Made with ❤️ | All rights reserved <FaRegCopyright /> 2025
        <Link
          to={"/legal "}
          className="flex items-center gap-1 hover:text-blue-500"
        >
          <p className="text-sm">Privacy & Policies</p>
        </Link>{" "}
      </h2>
    </footer>
  );
}
