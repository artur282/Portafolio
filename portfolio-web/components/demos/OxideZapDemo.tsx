"use client";

import { useEffect, useState } from "react";

import type { DemoChildProps, OxideDemoCopy } from "@/components/demos/types";

type AccountId = "personal" | "work";

export function OxideZapDemo({ copy, action }: DemoChildProps<OxideDemoCopy>) {
  const [account, setAccount] = useState<AccountId>("personal");
  const [locked, setLocked] = useState(false);
  const [batterySaver, setBatterySaver] = useState(false);
  const [lowMemory, setLowMemory] = useState(false);
  const [trayOpen, setTrayOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [notificationsOn, setNotificationsOn] = useState(true);
  const [proxyOn, setProxyOn] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      switch (action.type) {
        case "oxide-account-work":
          setAccount("work");
          break;
        case "oxide-tray-open":
          setTrayOpen(true);
          break;
        case "oxide-lock-on":
          setLocked(true);
          break;
        case "oxide-lock-off":
          setLocked(false);
          break;
        case "oxide-battery-on":
          setBatterySaver(true);
          setLocked(false);
          break;
        default:
          break;
      }
    }, 0);

    return () => window.clearTimeout(timer);
  }, [action]);

  const accountName =
    account === "personal" ? copy.accountPersonal : copy.accountWork;

  return (
    <div className="demo-mock oxide-mock">
      <div className="oxide-layout">
        <div className="demo-desktop">
          <section className="demo-shell" data-tour="oxide-shell">
            <header className="demo-titlebar">
              <span className="demo-window-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="demo-title-text">OxideZap · Linux · WebKitGTK</span>
              <div className="demo-title-actions">
                <button
                  type="button"
                  className="demo-title-button"
                  aria-pressed={trayOpen}
                  onClick={() => setTrayOpen((current) => !current)}
                >
                  {copy.tray}
                </button>
                <button
                  type="button"
                  className="demo-title-button"
                  aria-pressed={paletteOpen}
                  onClick={() => setPaletteOpen((current) => !current)}
                >
                  {copy.palette}
                </button>
              </div>
            </header>

            {trayOpen ? (
              <div className="demo-tray-menu" role="status">
                <p>{copy.accounts}</p>
                <span>
                  {copy.accountPersonal} · 3
                </span>
                <span>
                  {copy.accountWork} · 1
                </span>
                <button
                  type="button"
                  className="demo-button demo-button-ghost"
                  onClick={() => setLocked(true)}
                >
                  {copy.lock}
                </button>
              </div>
            ) : null}

            {paletteOpen ? (
              <div className="demo-palette" role="status">
                <p>&gt; {copy.palette}</p>
                <span>{copy.accountPersonal}</span>
                <span>{copy.accountWork}</span>
                <span>{copy.lock}</span>
              </div>
            ) : null}
          </section>

          <div className="demo-whatsapp-layout">
            <section className="demo-account-rail" data-tour="oxide-accounts">
              <p className="demo-rail-title">{copy.accounts}</p>
              <button
                type="button"
                className="demo-account"
                aria-pressed={account === "personal"}
                onClick={() => setAccount("personal")}
              >
                <span className="demo-avatar">P</span>
                <span>{copy.accountPersonal}</span>
                <small>3</small>
              </button>
              <button
                type="button"
                className="demo-account"
                aria-pressed={account === "work"}
                onClick={() => setAccount("work")}
              >
                <span className="demo-avatar">W</span>
                <span>{copy.accountWork}</span>
                <small>1</small>
              </button>
            </section>

            <div className="demo-webview">
              <header className="demo-webview-head">
                <strong>{accountName}</strong>
                <span className="demo-webview-url">web.whatsapp.com</span>
              </header>

              <div className="demo-chat">
                <p className="demo-chat-label">
                  WebKitGTK · {account === "personal" ? "store-a" : "store-b"}
                </p>
                <div className="demo-bubble demo-bubble-left">
                  <span>···</span>
                </div>
                <div className="demo-bubble demo-bubble-right">
                  <span>···</span>
                </div>
                <div className="demo-chat-input" aria-hidden="true">
                  <span />
                </div>
              </div>

              {locked ? (
                <div className="demo-lock-overlay" role="status">
                  <strong>{copy.lock}</strong>
                  <p>{copy.locked}</p>
                  <button
                    type="button"
                    className="demo-button"
                    onClick={() => setLocked(false)}
                  >
                    {copy.unlock}
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </div>

        <div className="oxide-side">
          <section className="demo-mock-panel" data-tour="oxide-security">
            <header className="demo-panel-head">
              <h4>{copy.security}</h4>
            </header>
            <div className="demo-toggle-row">
              <span>{copy.proxy}</span>
              <button
                type="button"
                className="demo-chip"
                aria-pressed={proxyOn}
                onClick={() => setProxyOn((current) => !current)}
              >
                {proxyOn ? copy.on : copy.off}
              </button>
            </div>
            <div className="demo-toggle-row">
              <span>{copy.notifications}</span>
              <button
                type="button"
                className="demo-chip"
                aria-pressed={notificationsOn}
                onClick={() => setNotificationsOn((current) => !current)}
              >
                {notificationsOn ? copy.on : copy.off}
              </button>
            </div>
            <div className="demo-actions-row">
              <button
                type="button"
                className="demo-button"
                onClick={() => setLocked((current) => !current)}
              >
                {locked ? copy.unlock : copy.lock}
              </button>
            </div>
          </section>

          <section className="demo-mock-panel" data-tour="oxide-performance">
            <header className="demo-panel-head">
              <h4>{copy.performance}</h4>
            </header>
            <div className="demo-toggle-row">
              <span>{copy.batterySaver}</span>
              <button
                type="button"
                className="demo-chip"
                aria-pressed={batterySaver}
                onClick={() => setBatterySaver((current) => !current)}
              >
                {batterySaver ? copy.on : copy.off}
              </button>
            </div>
            <div className="demo-toggle-row">
              <span>{copy.lowMemory}</span>
              <button
                type="button"
                className="demo-chip"
                aria-pressed={lowMemory}
                onClick={() => setLowMemory((current) => !current)}
              >
                {lowMemory ? copy.on : copy.off}
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
