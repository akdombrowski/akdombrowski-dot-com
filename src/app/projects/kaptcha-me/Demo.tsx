"use client";

import { useEffect, useRef } from "react";
import styles from "./page.module.css";

const bundledDemo = "/kaptcha-demo/index.html";

export default function Demo({ origin }: { origin?: string }) {
  const frame = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const iframe = frame.current;
    if (!origin || !iframe) return;

    // A blocked frame still fires load. Wait for the game itself to signal readiness.
    const timer = window.setTimeout(() => {
      iframe.src = bundledDemo;
      iframe.style.visibility = "visible";
    }, 4000);
    function ready(event: MessageEvent) {
      if (
        iframe &&
        event.source === iframe.contentWindow &&
        event.origin === origin &&
        event.data === "kaptcha-me:ready"
      ) {
        window.clearTimeout(timer);
        iframe.style.visibility = "visible";
      }
    }
    window.addEventListener("message", ready);
    iframe.style.visibility = "hidden";
    iframe.src = origin + "/demo";
    return () => {
      window.removeEventListener("message", ready);
      window.clearTimeout(timer);
    };
  }, [origin]);

  return (
    <iframe
      className={styles.demo}
      ref={frame}
      title="Interactive demo — kaptcha-me racing challenge"
      src={origin ? undefined : bundledDemo}
    />
  );
}
