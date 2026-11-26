"use client";

import { useEffect, useState } from "react";

export function TikFinityStatus() {
  const [online, setOnline] = useState(false);

  useEffect(() => {
    let socket: WebSocket | null = null;
    let timer = 0;
    let stopped = false;
    const connect = () => {
      if (stopped) return;
      try {
        socket = new WebSocket("ws://127.0.0.1:21213/");
      } catch {
        timer = window.setTimeout(connect, 3000);
        return;
      }
      socket.onopen = () => setOnline(true);
      socket.onclose = () => {
        setOnline(false);
        timer = window.setTimeout(connect, 2500);
      };
      socket.onerror = () => setOnline(false);
    };
    connect();
    return () => {
      stopped = true;
      window.clearTimeout(timer);
      socket?.close();
    };
  }, []);

  return (
    <p
      data-testid="tikfinity-status"
      className="flex items-center gap-2 text-sm font-bold text-[var(--card-ink)]"
    >
      <span
        className={`h-2.5 w-2.5 rounded-full ${online ? "bg-[#0f7a56]" : "bg-[#c63b4a]"}`}
      />
      {online ? "TikFinity online" : "TikFinity offline — retrying"}
    </p>
  );
}
