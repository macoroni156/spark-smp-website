"use client";

import { useEffect, useState } from "react";

export default function ServerStatus() {
  const [status, setStatus] = useState<any>(null);

  useEffect(() => {
    fetch("https://api.mcsrvstat.us/2/sparksmp.my-smp.net")
      .then((res) => res.json())
      .then((data) => setStatus(data))
      .catch((err) => console.error(err));
  }, []);

  if (!status) return <p>Loading server status...</p>;

  return (
    <div style={{ fontSize: "1.2rem", marginTop: "20px", backgroundColor: "rgba(0,0,0,0.5)", padding: "15px", borderRadius: "10px" }}>
      <h2>Server Status:</h2>
      <p>
        {status.online ? "🟢 Online" : "🔴 Offline"}{" "}
        {status.online && `(Players: ${status.players.online}/${status.players.max})`}
      </p>
    </div>
  );
}
