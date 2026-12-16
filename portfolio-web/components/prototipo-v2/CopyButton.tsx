"use client";

import { useEffect, useState } from "react";

async function writeClipboard(value: string): Promise<boolean> {
  if (navigator.clipboard?.writeText) {
    const copied = await Promise.race([
      navigator.clipboard
        .writeText(value)
        .then(() => true)
        .catch(() => false),
      new Promise<boolean>((resolve) => {
        window.setTimeout(() => resolve(false), 650);
      }),
    ]);
    if (copied) return true;
  }

  try {
    const area = document.createElement("textarea");
    area.value = value;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

export function CopyButton({
  value,
  idleLabel,
  copiedLabel,
  failedLabel,
  className = "p2-copy-btn",
}: {
  value: string;
  idleLabel: string;
  copiedLabel: string;
  failedLabel: string;
  className?: string;
}) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = window.setTimeout(() => setStatus("idle"), 1900);
    return () => window.clearTimeout(timer);
  }, [status]);

  const handleCopy = async () => {
    const ok = await writeClipboard(value);
    setStatus(ok ? "copied" : "failed");
  };

  return (
    <button
      type="button"
      className={className}
      data-status={status}
      onClick={handleCopy}
    >
      {status === "copied" ? copiedLabel : status === "failed" ? failedLabel : idleLabel}
    </button>
  );
}
