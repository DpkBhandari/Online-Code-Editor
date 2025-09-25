import logo from "../assets/remote.png";
import { useState } from "react";

export default function HomePage() {
  document.title = "Home page | online code editor";
  const [roomId, setRoomId] = useState("");
  const [username, setUsername] = useState("");

  const handleJoin = () => {
    console.log("Room ID:", roomId, "Username:", username);
    // add join room logic here
  };

  return (
    <div className="max-w-md w-full shadow-2xl text-black rounded-2xl flex flex-col items-center gap-12 p-6 mx-auto mt-10">
      <div className="flex items-center gap-4 w-full">
        <img src={logo} alt="Online Code Editor logo" className="h-12" />
        <div>
          <h2 className="text-3xl font-bold mt-4">Online Code Editor</h2>
          <p className="text-sm font-thin">Instant Coding, Zero Setup</p>
        </div>
      </div>

      <div className="w-full flex flex-col gap-2">
        <p className="text-xl font-medium">Enter your Room ID</p>
        <input
          type="text"
          placeholder="Enter room ID"
          value={roomId}
          onChange={(e) => setRoomId(e.target.value)}
          className="h-12 w-full border-gray-400 border-[1px] placeholder:font-thin focus:border-blue-600 outline-none p-2 rounded-md"
        />
        <input
          type="text"
          placeholder="Enter your username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="h-12 w-full border-gray-400 border-[1px] placeholder:font-thin focus:border-blue-600 outline-none p-2 rounded-md"
        />
      </div>

      <div className="flex flex-col gap-4 items-center justify-center w-full">
        <button
          onClick={handleJoin}
          className="h-12 w-full  px-6 bg-blue-500 text-white hover:shadow-2xl hover:shadow-amber-900 text-xl rounded-md hover:bg-blue-400"
        >
          Join
        </button>
        <p className="text-sm text-center">
          If you don't have an invite ID, create a new room
        </p>
      </div>
    </div>
  );
}
