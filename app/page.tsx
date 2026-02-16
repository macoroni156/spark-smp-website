"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function Home() {
  const [status, setStatus] = useState<any>(null);
  const [showStaff, setShowStaff] = useState(false); // Toggle staff list

  useEffect(() => {
    fetch("https://api.mcsrvstat.us/2/sparksmp.my-smp.net")
      .then((res) => res.json())
      .then((data) => setStatus(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
        textAlign: "center",
        color: "white",
        backgroundImage: "url('/background.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        position: "relative",
      }}
    >
      {/* Dark overlay for readability */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(0,0,0,0.5)",
          zIndex: 0,
        }}
      ></div>

      {/* Content */}
      <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center" }}>
        {/* Logo */}
        <Image
          src="/logo.png"
          alt="Spark SMP Logo"
          width={200}
          height={200}
          style={{ borderRadius: "20px", marginBottom: "30px" }}
        />

        {/* Title */}
        <h1 style={{ fontSize: "4rem", marginBottom: "20px" }}>
          Welcome to Spark SMP
        </h1>
        <p style={{ fontSize: "1.5rem", marginBottom: "40px" }}>
          Join our Minecraft server at <strong>sparksmp.my-smp.net</strong>
        </p>

        {/* Discord Button */}
        <a
          href="https://discord.com/invite/YOUR_DISCORD_LINK"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-block",
            padding: "15px 40px",
            backgroundColor: "#7289DA",
            color: "#fff",
            fontWeight: "bold",
            borderRadius: "10px",
            fontSize: "1.2rem",
            marginBottom: "20px",
            textDecoration: "none",
          }}
        >
          Join Discord
        </a>

        {/* Staff Team Button */}
        <button
          onClick={() => setShowStaff(!showStaff)}
          style={{
            padding: "15px 40px",
            backgroundColor: "#ff9900",
            color: "#fff",
            fontWeight: "bold",
            borderRadius: "10px",
            fontSize: "1.2rem",
            marginBottom: "20px",
            cursor: "pointer",
          }}
        >
          Staff Team
        </button>

        {/* Staff List */}
        {showStaff && (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              gap: "10px",
              backgroundColor: "rgba(0,0,0,0.6)",
              padding: "20px",
              borderRadius: "10px",
              fontSize: "1.2rem",
              marginTop: "20px",
              minWidth: "250px",
            }}
          >
            <span>---> Owner &lt;---</span>
            <span>Co1fin</span>
            <span>---> Developer &lt;---</span>
            <span>MrCreamz</span>
          </div>
        )}

        {/* Server Status */}
        <div
          style={{
            fontSize: "1.2rem",
            backgroundColor: "rgba(0,0,0,0.5)",
            padding: "15px",
            borderRadius: "10px",
            marginTop: "30px",
          }}
        >
          {status ? (
            <p>
              {status.online ? "🟢 Online" : "🔴 Offline"}{" "}
              {status.online &&
                `(Players: ${status.players.online}/${status.players.max})`}
            </p>
          ) : (
            <p>Loading server status...</p>
          )}
        </div>
      </div>
    </main>
  );
}
