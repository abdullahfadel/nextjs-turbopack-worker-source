"use client";
import { useEffect, useState } from "react";

export default function Page() {
  const [answer, setAnswer] = useState("waiting");
  useEffect(() => {
    const worker = new Worker(new URL("./worker.ts", import.meta.url));
    worker.onmessage = (event: MessageEvent<string>) => setAnswer(event.data);
    worker.postMessage("ping");
    return () => worker.terminate();
  }, []);
  return <p>{answer}</p>;
}
