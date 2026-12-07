"use client";

import { useEffect, useRef } from "react";

const binaryStreams = [
  "01010110 10101100 01110101 11001010 01101001 10110010 00101110 11000101",
  "11100010 01010101 10110011 00101010 11010001 01001110 10010101 00111010",
];

export function BinaryErrorPanel() {
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = panel.current;
    if (!element || !("IntersectionObserver" in window)) return;

    let inView = false;
    const updateVisibility = () => {
      element.dataset.visible = String(inView && document.visibilityState === "visible");
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      updateVisibility();
    });

    observer.observe(element);
    document.addEventListener("visibilitychange", updateVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, []);

  return (
    <div
      className="hero-terminal"
      data-visible="false"
      ref={panel}
      role="img"
      aria-label="Painel visual com fluxo binário e mensagem de erro: sinal interrompido, recalculando rota."
    >
      <div className="binary-field" aria-hidden="true">
        {binaryStreams.map((stream, index) => (
          <div className={`binary-row binary-row-${index + 1}`} key={stream}>
            <div className="binary-track">
              <span>{stream}</span>
              <span>{stream}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="terminal-topline" aria-hidden="true">
        <span><i className="terminal-dot" />NETWORK // TRACE</span>
        <span>DNS · 01</span>
      </div>

      <div className="terminal-message" aria-hidden="true">
        <p className="terminal-kicker">REQUEST // FAILED</p>
        <p className="terminal-error"><span>ERROR</span> 0xD15</p>
        <p className="terminal-description">Sinal interrompido.<br />Recalculando rota...</p>
      </div>

      <div className="terminal-footer" aria-hidden="true">
        <span className="terminal-status"><i className="terminal-dot" />RETRYING CONNECTION</span>
        <span>01 / 03</span>
      </div>
    </div>
  );
}
