import { useEffect, useState } from "react";

export default function Demo() {
  const [msg, setMsg] = useState("");

  const URL = "http://localhost:8000/api/v1/admin/users";
  useEffect(() => {
    fetch(URL)
      .then((res) => res.json())
      .then((data) => setMsg(data.message))
      .catch((err) => console.log(err.message));
  }, []);

  return <div>Demo data: {msg}</div>;
}
