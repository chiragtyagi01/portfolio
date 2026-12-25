"use client";

import { useEffect, useState } from "react";

export function useISTClock() {
  const [time, setTime] = useState<string>("--:--:-- --");
  const [greeting, setGreeting] = useState<string>("Hello there!");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const formatted = now.toLocaleTimeString("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      });
      setTime(formatted.toUpperCase());

      const hourStr = now.toLocaleString("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "numeric",
        hour12: false,
      });
      const hour = Number(hourStr);
      if (hour < 12) setGreeting("Good morning!");
      else if (hour < 17) setGreeting("Good afternoon!");
      else setGreeting("Good evening!");
    };

    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return { time, greeting };
}
