"use client";

import type { CSSProperties, ReactNode } from "react";

function El({
  x, y, w, h, anim, delay, style, t, children, className,
}: {
  x: string; y: string; w?: string; h?: string; anim?: string; delay?: number;
  style?: CSSProperties; t?: string; children?: ReactNode; className?: string;
}) {
  const finalStyle = {
    left: x,
    top: y,
    ...(w ? { width: w } : {}),
    ...(h ? { height: h } : {}),
    ...style,
    ...(delay ? { "--d": `${delay}s` } : {}),
  } as CSSProperties;
  return (
    <span className={`p2-tech-el${anim ? ` anim-${anim}` : ""}${className ? ` ${className}` : ""}`} style={finalStyle}>
      {t ? <span className="p2-tech-glyph">{t}</span> : null}
      {children}
    </span>
  );
}

function Dot(props: Parameters<typeof El>[0]) {
  return <El {...props} style={{ borderRadius: "50%", ...props.style }} />;
}

function Stage({ slug, children }: { slug: string; children: ReactNode }) {
  return (
    <div className={`p2-tech-scene p2-tech-scene--${slug}`} aria-hidden="true">
      <div className="p2-tech-canvas">{children}</div>
    </div>
  );
}

const SCENES: Record<string, ReactNode> = {
  // ── Languages ───────────────────────────────────────────────────────
  Python: (
    <Stage slug="python">
      <El x="18%" y="22%" w="36%" h="22%" anim="wave" style={{ background: "var(--ts-blue)", borderRadius: "45% 55% 42% 58%" }} />
      <El x="46%" y="44%" w="36%" h="22%" anim="wave" delay={-0.9} style={{ background: "var(--ts-gold)", borderRadius: "55% 45% 58% 42%" }} />
      <Dot x="28%" y="29%" w="7px" h="7px" style={{ background: "var(--ts-paper)" }} />
      <Dot x="68%" y="52%" w="7px" h="7px" style={{ background: "var(--ts-ink)" }} />
      <El x="42%" y="34%" w="16%" h="18%" t="py" anim="pulse" style={{ color: "var(--ts-blue)", border: "1px solid var(--ts-blue)", background: "var(--ts-paper)" }} />
      <El x="80%" y="20%" w="7%" h="4%" anim="float" style={{ background: "var(--ts-blue)", opacity: 0.5 }} />
    </Stage>
  ),
  Rust: (
    <Stage slug="rust">
      <Dot x="34%" y="14%" w="30%" h="60%" anim="spin" style={{ border: "3px dashed var(--ts-coral)" }} />
      <Dot x="42%" y="27%" w="14%" h="32%" style={{ border: "2px solid var(--ts-coral)", background: "var(--ts-paper)" }} />
      <El x="45%" y="34%" w="8%" h="16%" t="rs" style={{ color: "var(--ts-coral)" }} />
      <Dot x="38%" y="20%" w="5px" h="5px" style={{ background: "var(--ts-gold)" }} />
      <El x="64%" y="24%" w="19%" h="8%" anim="flow-x" style={{ border: "1px solid var(--ts-coral)", background: "var(--ts-paper)" }} t="own" />
      <El x="66%" y="52%" w="18%" h="2px" anim="draw" delay={-0.5} style={{ background: "var(--ts-ink)" }} />
      <Dot x="86%" y="49%" w="9px" h="9px" anim="pulse" style={{ background: "var(--ts-coral)" }} />
    </Stage>
  ),
  Kotlin: (
    <Stage slug="kotlin">
      <El x="26%" y="16%" w="14%" h="64%" anim="float" style={{ background: "var(--ts-purple)", borderRadius: "4px" }} t="K" />
      <El x="43%" y="12%" w="22%" h="15%" anim="slide" style={{ background: "var(--ts-cyan)", rotate: "-28deg" }} />
      <El x="43%" y="70%" w="22%" h="15%" anim="slide" delay={-0.5} style={{ background: "var(--ts-gold)", rotate: "28deg" }} />
      <El x="62%" y="34%" w="20%" h="12%" anim="pulse" style={{ border: "1px solid var(--ts-purple)", background: "var(--ts-paper)" }} t="Kt" />
      <Dot x="80%" y="20%" w="8px" h="8px" anim="pulse" style={{ background: "var(--ts-cyan)" }} />
      <Dot x="54%" y="42%" w="8px" h="8px" anim="ripple" style={{ border: "1px solid var(--ts-purple)" }} />
    </Stage>
  ),
  TypeScript: (
    <Stage slug="typescript">
      <El x="18%" y="24%" w="24%" h="46%" anim="float" style={{ background: "var(--ts-blue)", color: "var(--ts-paper)", borderRadius: "5px" }} t="TS" />
      <El x="52%" y="18%" w="26%" h="2px" anim="draw" style={{ background: "var(--ts-blue)" }} />
      <El x="52%" y="38%" w="18%" h="7%" anim="slide" style={{ border: "1px solid var(--ts-blue)", background: "var(--ts-paper)" }} t="type" />
      <El x="52%" y="60%" w="24%" h="10%" anim="pulse" style={{ border: "1px solid var(--ts-coral)" }} />
      <El x="76%" y="55%" w="4%" h="20%" anim="blink" style={{ background: "var(--ts-coral)" }} />
    </Stage>
  ),
  JavaScript: (
    <Stage slug="javascript">
      <El x="22%" y="26%" w="24%" h="42%" anim="pulse" style={{ background: "var(--ts-gold)", borderRadius: "4px" }} t="JS" />
      <Dot x="58%" y="18%" w="8px" h="8px" anim="pulse" style={{ background: "var(--ts-gold)" }} />
      <El x="55%" y="40%" w="26%" h="2px" anim="draw" delay={-0.4} style={{ background: "var(--ts-ink)" }} />
      <Dot x="78%" y="46%" w="9px" h="9px" anim="flow-y" style={{ border: "2px solid var(--ts-blue)" }} />
      <El x="60%" y="68%" w="22%" h="8%" anim="slide" style={{ border: "1px solid var(--ts-gold)", background: "var(--ts-paper)" }} t="async" />
    </Stage>
  ),
  SQL: (
    <Stage slug="sql">
      <El x="14%" y="18%" w="56%" h="58%" anim="float" style={{ border: "2px solid var(--ts-blue)", background: "var(--ts-paper)" }} />
      <El x="14%" y="30%" w="56%" h="1px" style={{ background: "var(--ts-line-strong)" }} />
      <El x="14%" y="44%" w="56%" h="1px" style={{ background: "var(--ts-line-strong)" }} />
      <El x="14%" y="58%" w="56%" h="1px" style={{ background: "var(--ts-line-strong)" }} />
      <El x="20%" y="22%" w="16%" h="4%" t="id" style={{ color: "var(--ts-blue)" }} />
      <El x="44%" y="36%" w="20%" h="4%" anim="slide" style={{ background: "var(--ts-blue)", opacity: 0.3 }} />
      <El x="74%" y="34%" w="12%" h="10%" anim="pulse" style={{ background: "var(--ts-coral)", color: "var(--ts-paper)" }} t="Q" />
      <El x="62%" y="64%" w="20%" h="2px" anim="draw" style={{ background: "var(--ts-coral)" }} />
    </Stage>
  ),

  // ── Backend ─────────────────────────────────────────────────────────
  FastAPI: (
    <Stage slug="fastapi">
      <El x="24%" y="12%" w="18%" h="68%" anim="pulse" className="p2-tech-bolt" style={{ background: "var(--ts-teal)" }} />
      <El x="48%" y="28%" w="28%" h="2px" anim="flow-x" style={{ background: "var(--ts-line-strong)" }} />
      <El x="48%" y="50%" w="22%" h="2px" anim="flow-x" delay={-0.6} style={{ background: "var(--ts-line-strong)" }} />
      <Dot x="80%" y="23%" w="10px" h="10px" style={{ background: "var(--ts-teal)" }} />
      <El x="52%" y="62%" w="24%" h="12%" anim="float" style={{ border: "1px solid var(--ts-teal)", background: "var(--ts-paper)" }} t="POST" />
      <Dot x="34%" y="24%" w="7%" h="12%" anim="ripple" style={{ border: "2px solid var(--ts-teal)" }} />
    </Stage>
  ),
  Django: (
    <Stage slug="django">
      <El x="20%" y="20%" w="30%" h="58%" anim="float" style={{ background: "var(--ts-green)", borderRadius: "0 50% 50% 0", color: "var(--ts-paper)" }} t="D" />
      <El x="43%" y="34%" w="18%" h="26%" anim="pulse" delay={-0.4} style={{ background: "var(--ts-green)", borderRadius: "50%", opacity: 0.55 }} />
      <El x="64%" y="24%" w="20%" h="8%" anim="flow-y" style={{ border: "1px solid var(--ts-green)", background: "var(--ts-paper)" }} t="url" />
      <El x="64%" y="52%" w="20%" h="8%" anim="flow-y" delay={-0.5} style={{ border: "1px solid var(--ts-green)", background: "var(--ts-paper)" }} t="view" />
      <Dot x="72%" y="78%" w="9px" h="9px" anim="pulse" style={{ background: "var(--ts-green)" }} />
    </Stage>
  ),
  SQLAlchemy: (
    <Stage slug="sqlalchemy">
      <El x="12%" y="28%" w="28%" h="30%" anim="float" style={{ border: "2px solid var(--ts-coral)", background: "var(--ts-paper)" }} t="class" />
      <El x="62%" y="28%" w="28%" h="30%" anim="float" delay={-0.6} style={{ border: "2px solid var(--ts-blue)", background: "var(--ts-paper)" }} t="table" />
      <El x="40%" y="42%" w="22%" h="2px" anim="draw" style={{ background: "var(--ts-ink)" }} />
      <Dot x="47%" y="36%" w="8px" h="8px" anim="pulse" style={{ background: "var(--ts-coral)" }} />
      <El x="32%" y="68%" w="38%" h="2px" anim="draw" delay={-0.4} style={{ background: "var(--ts-line-strong)" }} />
      <El x="35%" y="74%" w="32%" h="7%" anim="pulse" style={{ border: "1px solid var(--ts-line-strong)", background: "var(--ts-paper)" }} t="ORM" />
    </Stage>
  ),
  Pydantic: (
    <Stage slug="pydantic">
      <El x="34%" y="8%" w="32%" h="76%" anim="float" className="p2-tech-shield" style={{ background: "var(--ts-green)", opacity: 0.12 }} />
      <El x="35%" y="9%" w="30%" h="74%" anim="pulse" className="p2-tech-shield" style={{ border: "2px solid var(--ts-green)" }} />
      <El x="42%" y="36%" w="16%" h="16%" t="✓" anim="pop" style={{ color: "var(--ts-green)" }} />
      <El x="16%" y="30%" w="12%" h="8%" anim="slide" style={{ border: "1px solid var(--ts-line-strong)", background: "var(--ts-paper)" }} t="str" />
      <El x="16%" y="58%" w="12%" h="8%" anim="slide" delay={-0.4} style={{ border: "1px solid var(--ts-line-strong)", background: "var(--ts-paper)" }} t="int" />
      <El x="74%" y="44%" w="14%" h="2px" anim="flow-x" style={{ background: "var(--ts-green)" }} />
    </Stage>
  ),
  "REST APIs": (
    <Stage slug="rest">
      <El x="10%" y="22%" w="18%" h="14%" anim="slide" style={{ border: "1px solid var(--ts-blue)", background: "var(--ts-paper)" }} t="GET" />
      <El x="10%" y="56%" w="18%" h="14%" anim="slide" delay={-0.5} style={{ border: "1px solid var(--ts-coral)", background: "var(--ts-paper)" }} t="POST" />
      <El x="32%" y="36%" w="28%" h="2px" anim="flow-x" style={{ background: "var(--ts-blue)" }} />
      <El x="32%" y="63%" w="28%" h="2px" anim="flow-x" delay={-0.4} style={{ background: "var(--ts-coral)" }} />
      <Dot x="36%" y="32%" w="9px" h="9px" anim="pulse" style={{ background: "var(--ts-blue)" }} />
      <El x="64%" y="24%" w="24%" h="52%" anim="float" style={{ border: "2px solid var(--ts-ink)", background: "var(--ts-paper)" }} t="API" />
      <El x="68%" y="58%" w="16%" h="5%" style={{ background: "var(--ts-line)" }} />
    </Stage>
  ),
  WebSockets: (
    <Stage slug="websockets">
      <El x="10%" y="30%" w="18%" h="36%" anim="pulse" style={{ border: "2px solid var(--ts-teal)", background: "var(--ts-paper)", borderRadius: "4px" }} t="ws" />
      <El x="72%" y="30%" w="18%" h="36%" anim="pulse" delay={-0.6} style={{ border: "2px solid var(--ts-teal)", background: "var(--ts-paper)", borderRadius: "4px" }} t="ws" />
      <El x="30%" y="38%" w="40%" h="2px" anim="flow-x" style={{ background: "var(--ts-teal)" }} />
      <El x="30%" y="56%" w="40%" h="2px" anim="flow-x" delay={-0.45} style={{ background: "var(--ts-coral)" }} />
      <Dot x="47%" y="23%" w="8px" h="8px" anim="pulse" style={{ background: "var(--ts-teal)" }} />
      <El x="40%" y="70%" w="22%" h="7%" anim="float" style={{ border: "1px solid var(--ts-line-strong)", background: "var(--ts-paper)" }} t="duplex" />
    </Stage>
  ),

  // ── Native ──────────────────────────────────────────────────────────
  "Jetpack Compose": (
    <Stage slug="jetpack-compose">
      <El x="22%" y="16%" w="38%" h="58%" anim="float" style={{ border: "1px solid var(--ts-line-strong)", background: "var(--ts-paper)" }} />
      <El x="34%" y="26%" w="38%" h="58%" anim="float" delay={-0.6} style={{ border: "2px solid var(--ts-green)", background: "var(--ts-paper)" }} />
      <El x="44%" y="42%" w="18%" h="11%" anim="pulse" style={{ background: "var(--ts-green)", color: "var(--ts-paper)" }} t="UI" />
      <Dot x="68%" y="18%" w="20%" h="28%" anim="ripple" style={{ border: "2px solid var(--ts-green)" }} />
      <El x="44%" y="62%" w="18%" h="2px" anim="draw" style={{ background: "var(--ts-green)" }} />
    </Stage>
  ),
  GPUI: (
    <Stage slug="gpui">
      <El x="18%" y="18%" w="64%" h="62%" anim="float" style={{ border: "2px solid var(--ts-ink)", background: "var(--ts-paper)" }} />
      <El x="18%" y="30%" w="64%" h="1px" style={{ background: "var(--ts-line-strong)" }} />
      <El x="40%" y="18%" w="1px" h="62%" style={{ background: "var(--ts-line)" }} />
      <El x="62%" y="18%" w="1px" h="62%" style={{ background: "var(--ts-line)" }} />
      <El x="24%" y="36%" w="34%" h="5%" anim="slide" style={{ background: "var(--ts-blue)" }} />
      <El x="24%" y="50%" w="24%" h="5%" anim="slide" delay={-0.4} style={{ background: "var(--ts-coral)" }} />
      <El x="68%" y="42%" w="8%" h="22%" anim="pulse" style={{ background: "var(--ts-ink)", color: "var(--ts-paper)" }} t="GPU" />
      <Dot x="54%" y="68%" w="8px" h="8px" anim="scan-x" style={{ background: "var(--ts-blue)" }} />
    </Stage>
  ),
  "egui / eframe": (
    <Stage slug="egui">
      <El x="18%" y="18%" w="60%" h="18%" anim="float" style={{ border: "1px solid var(--ts-line-strong)", background: "var(--ts-paper)" }} />
      <El x="23%" y="25%" w="16%" h="9%" anim="slide" style={{ background: "var(--ts-coral)" }} />
      <El x="18%" y="44%" w="60%" h="18%" anim="float" delay={-0.5} style={{ border: "1px solid var(--ts-line-strong)", background: "var(--ts-paper)" }} />
      <El x="23%" y="51%" w="28%" h="4%" anim="slide" delay={-0.5} style={{ background: "var(--ts-blue)" }} />
      <El x="64%" y="69%" w="14%" h="10%" anim="pulse" style={{ background: "var(--ts-ink)", color: "var(--ts-paper)" }} t="egui" />
      <El x="22%" y="72%" w="18%" h="7%" anim="blink" style={{ border: "1px solid var(--ts-blue)" }} />
    </Stage>
  ),
  "Tauri 2": (
    <Stage slug="tauri">
      <El x="14%" y="18%" w="48%" h="58%" anim="float" style={{ border: "2px solid var(--ts-blue)", background: "var(--ts-paper)" }}>
        <span className="p2-tech-window-bar" />
      </El>
      <Dot x="62%" y="42%" w="24%" h="42%" anim="spin" style={{ border: "3px dashed var(--ts-coral)" }} />
      <El x="68%" y="53%" w="12%" h="12%" anim="pulse" style={{ border: "2px solid var(--ts-coral)", borderRadius: "50%", background: "var(--ts-paper)" }} />
      <El x="26%" y="38%" w="28%" h="2px" anim="draw" style={{ background: "var(--ts-line-strong)" }} />
      <El x="26%" y="52%" w="20%" h="2px" anim="draw" delay={-0.4} style={{ background: "var(--ts-line-strong)" }} />
      <El x="52%" y="34%" w="12%" h="6%" anim="flow-x" style={{ border: "1px solid var(--ts-blue)", background: "var(--ts-paper)" }} t="IPC" />
    </Stage>
  ),
  WebKitGTK: (
    <Stage slug="webkit">
      <El x="14%" y="18%" w="64%" h="62%" anim="float" style={{ border: "2px solid var(--ts-ink)", background: "var(--ts-paper)" }}>
        <span className="p2-tech-window-bar" />
      </El>
      <Dot x="32%" y="40%" w="26%" h="38%" anim="spin" style={{ border: "2px solid var(--ts-cyan)" }} />
      <El x="36%" y="48%" w="18%" h="1px" style={{ background: "var(--ts-cyan)" }} />
      <El x="62%" y="42%" w="11%" h="2px" anim="scan-y" style={{ background: "var(--ts-coral)" }} />
      <El x="62%" y="54%" w="8%" h="2px" anim="scan-y" delay={-0.5} style={{ background: "var(--ts-blue)" }} />
      <Dot x="46%" y="55%" w="5px" h="5px" anim="pulse" style={{ background: "var(--ts-cyan)" }} />
    </Stage>
  ),


  // ── Frontend ────────────────────────────────────────────────────────
  React: (
    <Stage slug="react">
      <El x="26%" y="26%" w="48%" h="2px" anim="spin" style={{ background: "var(--ts-cyan)" }} />
      <El x="26%" y="26%" w="48%" h="2px" anim="spin-rev" style={{ background: "var(--ts-cyan)", rotate: "60deg", top: "48%" }} />
      <El x="26%" y="26%" w="48%" h="2px" anim="spin" style={{ background: "var(--ts-cyan)", rotate: "-60deg", top: "48%" }} />
      <Dot x="46%" y="38%" w="8%" h="22%" anim="pulse" style={{ background: "var(--ts-cyan)" }} />
      <El x="14%" y="74%" w="20%" h="8%" anim="float" style={{ border: "1px solid var(--ts-cyan)", background: "var(--ts-paper)" }} t="useState" />
    </Stage>
  ),
  "React Native": (
    <Stage slug="react-native">
      <El x="34%" y="8%" w="32%" h="76%" anim="float" style={{ border: "2px solid var(--ts-ink)", borderRadius: "14px", background: "var(--ts-paper)" }} />
      <Dot x="44%" y="24%" w="12%" h="22%" anim="pulse" style={{ border: "2px solid var(--ts-cyan)" }} />
      <Dot x="48%" y="40%" w="4%" h="6%" style={{ background: "var(--ts-cyan)" }} />
      <El x="44%" y="60%" w="12%" h="2px" anim="draw" style={{ background: "var(--ts-line-strong)" }} />
      <El x="48%" y="68%" w="4%" h="6%" style={{ border: "1px solid var(--ts-line-strong)", borderRadius: "50%" }} />
      <Dot x="72%" y="24%" w="9px" h="9px" anim="orbit" style={{ background: "var(--ts-cyan)" }} />
    </Stage>
  ),
  "Next.js": (
    <Stage slug="nextjs">
      <Dot x="24%" y="14%" w="32%" h="60%" anim="float" style={{ border: "2px solid var(--ts-ink)", background: "var(--ts-paper)" }} />
      <El x="36%" y="34%" w="8%" h="20%" t="N" style={{ color: "var(--ts-ink)" }} />
      <El x="62%" y="24%" w="22%" h="7%" anim="flow-y" style={{ border: "1px solid var(--ts-blue)", background: "var(--ts-paper)" }} t="server" />
      <El x="62%" y="52%" w="22%" h="7%" anim="flow-y" delay={-0.5} style={{ border: "1px solid var(--ts-coral)", background: "var(--ts-paper)" }} t="client" />
      <El x="62%" y="76%" w="18%" h="2px" anim="draw" style={{ background: "var(--ts-line-strong)" }} />
      <Dot x="88%" y="34%" w="7px" h="7px" anim="pulse" style={{ background: "var(--ts-blue)" }} />
    </Stage>
  ),
  "Tailwind CSS": (
    <Stage slug="tailwind">
      <El x="10%" y="14%" w="18%" h="8%" anim="slide" style={{ border: "1px solid var(--ts-cyan)", background: "var(--ts-paper)" }} t="flex" />
      <El x="8%" y="34%" w="20%" h="8%" anim="slide" delay={-0.3} style={{ border: "1px solid var(--ts-cyan)", background: "var(--ts-paper)" }} t="p-4" />
      <El x="10%" y="58%" w="22%" h="8%" anim="slide" delay={-0.6} style={{ border: "1px solid var(--ts-cyan)", background: "var(--ts-paper)" }} t="gap-2" />
      <El x="44%" y="20%" w="42%" h="58%" anim="float" style={{ border: "2px solid var(--ts-cyan)", background: "var(--ts-paper)" }}>
        <span className="p2-tech-tailwind-bar" />
      </El>
      <El x="52%" y="46%" w="22%" h="2px" anim="draw" style={{ background: "var(--ts-cyan)" }} />
      <Dot x="82%" y="30%" w="7px" h="7px" anim="pulse" style={{ background: "var(--ts-cyan)" }} />
    </Stage>
  ),


  // ── Data ────────────────────────────────────────────────────────────
  PostgreSQL: (
    <Stage slug="postgresql">
      <El x="26%" y="12%" w="44%" h="20%" anim="float" style={{ background: "var(--ts-blue)", opacity: 0.22, border: "2px solid var(--ts-blue)", borderRadius: "50%" }} />
      <El x="26%" y="30%" w="44%" h="20%" anim="float" delay={-0.4} style={{ background: "var(--ts-blue)", opacity: 0.16, border: "2px solid var(--ts-blue)", borderRadius: "50%" }} />
      <El x="26%" y="48%" w="44%" h="20%" anim="float" delay={-0.8} style={{ background: "var(--ts-blue)", opacity: 0.1, border: "2px solid var(--ts-blue)", borderRadius: "50%" }} />
      <El x="40%" y="42%" w="16%" h="8%" t="PG" style={{ color: "var(--ts-blue)" }} />
      <Dot x="77%" y="22%" w="10px" h="10px" anim="pulse" style={{ background: "var(--ts-blue)" }} />
      <El x="68%" y="62%" w="22%" h="2px" anim="draw" style={{ background: "var(--ts-coral)" }} />
    </Stage>
  ),
  SQLite: (
    <Stage slug="sqlite">
      <El x="28%" y="12%" w="34%" h="76%" anim="float" style={{ border: "2px solid var(--ts-teal)", borderRadius: "10px", background: "var(--ts-paper)" }} />
      <El x="36%" y="24%" w="18%" h="2px" anim="draw" style={{ background: "var(--ts-teal)" }} />
      <El x="36%" y="38%" w="12%" h="2px" anim="draw" delay={-0.3} style={{ background: "var(--ts-line-strong)" }} />
      <El x="36%" y="52%" w="16%" h="2px" anim="draw" delay={-0.6} style={{ background: "var(--ts-line-strong)" }} />
      <El x="37%" y="66%" w="16%" h="12%" anim="pulse" style={{ border: "1px solid var(--ts-teal)", color: "var(--ts-teal)", background: "var(--ts-paper)" }} t=".db" />
      <Dot x="72%" y="24%" w="9px" h="9px" anim="pulse" style={{ background: "var(--ts-teal)" }} />
    </Stage>
  ),
  SQLCipher: (
    <Stage slug="sqlcipher">
      <El x="22%" y="20%" w="36%" h="66%" anim="float" style={{ border: "2px solid var(--ts-blue)", borderRadius: "8px", background: "var(--ts-paper)" }} />
      <El x="38%" y="26%" w="18%" h="12%" style={{ border: "2px solid var(--ts-blue)", borderBottom: 0, borderRadius: "50% 50% 0 0" }} />
      <El x="36%" y="42%" w="22%" h="16%" anim="pulse" style={{ background: "var(--ts-blue)", borderRadius: "3px" }} />
      <Dot x="47%" y="47%" w="5%" h="9%" style={{ background: "var(--ts-paper)" }} />
      <El x="64%" y="34%" w="22%" h="2px" anim="flow-x" style={{ background: "var(--ts-coral)" }} />
      <Dot x="86%" y="29%" w="9px" h="9px" anim="spin" style={{ border: "2px solid var(--ts-coral)" }} />
      <El x="62%" y="58%" w="20%" h="8%" anim="float" style={{ border: "1px solid var(--ts-blue)", background: "var(--ts-paper)" }} t="key" />
    </Stage>
  ),
  pgvector: (
    <Stage slug="pgvector">
      <El x="18%" y="20%" w="42%" h="2px" anim="draw" style={{ background: "var(--ts-line-strong)" }} />
      <El x="18%" y="44%" w="42%" h="2px" anim="draw" delay={-0.4} style={{ background: "var(--ts-line-strong)" }} />
      <El x="18%" y="68%" w="42%" h="2px" anim="draw" delay={-0.8} style={{ background: "var(--ts-line-strong)" }} />
      <Dot x="22%" y="14%" w="12%" h="22%" anim="pulse" style={{ border: "2px solid var(--ts-blue)" }} />
      <Dot x="50%" y="38%" w="12%" h="22%" anim="pulse" delay={-0.4} style={{ border: "2px solid var(--ts-coral)" }} />
      <Dot x="70%" y="16%" w="11%" h="20%" anim="float" style={{ background: "var(--ts-blue)", opacity: 0.35 }} />
      <El x="66%" y="46%" w="14%" h="10%" anim="slide" style={{ background: "var(--ts-blue)", color: "var(--ts-paper)" }} t="knn" />
      <El x="34%" y="54%" w="16%" h="2px" anim="flow-x" style={{ background: "var(--ts-coral)" }} />
    </Stage>
  ),
  Redis: (
    <Stage slug="redis">
      <El x="22%" y="18%" w="26%" h="16%" anim="float" style={{ background: "var(--ts-coral)", rotate: "45deg", opacity: 0.9 }} />
      <El x="36%" y="32%" w="26%" h="16%" anim="float" delay={-0.4} style={{ background: "var(--ts-red)", rotate: "45deg", opacity: 0.75 }} />
      <El x="50%" y="46%" w="26%" h="16%" anim="float" delay={-0.8} style={{ background: "var(--ts-coral)", rotate: "45deg", opacity: 0.55 }} />
      <El x="62%" y="20%" w="16%" h="8%" anim="slide" style={{ border: "1px solid var(--ts-red)", background: "var(--ts-paper)" }} t="GET" />
      <El x="62%" y="42%" w="16%" h="8%" anim="slide" delay={-0.4} style={{ border: "1px solid var(--ts-red)", background: "var(--ts-paper)" }} t="SET" />
      <Dot x="84%" y="60%" w="9px" h="9px" anim="pulse" style={{ background: "var(--ts-red)" }} />
    </Stage>
  ),
  Elasticsearch: (
    <Stage slug="elasticsearch">
      <Dot x="24%" y="14%" w="36%" h="64%" anim="scan-x" style={{ border: "3px solid var(--ts-gold)" }} />
      <El x="54%" y="68%" w="22%" h="4%" anim="float" style={{ background: "var(--ts-gold)", rotate: "40deg" }} />
      <Dot x="36%" y="30%" w="9px" h="9px" style={{ background: "var(--ts-gold)" }} />
      <Dot x="46%" y="46%" w="7px" h="7px" style={{ background: "var(--ts-coral)" }} />
      <Dot x="32%" y="52%" w="7px" h="7px" style={{ background: "var(--ts-blue)" }} />
      <El x="66%" y="18%" w="16%" h="8%" anim="slide" style={{ border: "1px solid var(--ts-gold)", background: "var(--ts-paper)" }} t="query" />
      <El x="66%" y="42%" w="16%" h="8%" anim="slide" delay={-0.4} style={{ border: "1px solid var(--ts-gold)", background: "var(--ts-paper)" }} t="hits" />
    </Stage>
  ),
  Supabase: (
    <Stage slug="supabase">
      <El x="30%" y="10%" w="20%" h="72%" anim="pulse" className="p2-tech-bolt" style={{ background: "var(--ts-green)" }} />
      <El x="54%" y="22%" w="24%" h="12%" anim="float" style={{ border: "1px solid var(--ts-green)", background: "var(--ts-paper)" }} t="auth" />
      <El x="54%" y="44%" w="24%" h="12%" anim="float" delay={-0.4} style={{ border: "1px solid var(--ts-green)", background: "var(--ts-paper)" }} t="db" />
      <El x="54%" y="66%" w="24%" h="12%" anim="float" delay={-0.8} style={{ border: "1px solid var(--ts-green)", background: "var(--ts-paper)" }} t="edge" />
      <El x="16%" y="32%" w="12%" h="2px" anim="flow-x" style={{ background: "var(--ts-green)" }} />
    </Stage>
  ),

  // ── AI ──────────────────────────────────────────────────────────────
  RAG: (
    <Stage slug="rag">
      <El x="8%" y="30%" w="16%" h="16%" anim="float" style={{ border: "1px solid var(--ts-blue)", background: "var(--ts-paper)" }} t="query" />
      <Dot x="34%" y="20%" w="22%" h="38%" anim="pulse" style={{ border: "2px solid var(--ts-blue)" }} />
      <El x="40%" y="32%" w="10%" h="12%" t="top-k" style={{ color: "var(--ts-blue)" }} />
      <El x="66%" y="18%" w="24%" h="16%" anim="float" delay={-0.4} style={{ border: "1px solid var(--ts-line-strong)", background: "var(--ts-paper)" }} t="docs" />
      <El x="62%" y="50%" w="28%" h="18%" anim="pulse" style={{ border: "2px solid var(--ts-coral)", background: "var(--ts-paper)" }} t="answer" />
      <El x="24%" y="52%" w="14%" h="2px" anim="flow-x" style={{ background: "var(--ts-line-strong)" }} />
      <El x="56%" y="58%" w="10%" h="2px" anim="flow-x" delay={-0.5} style={{ background: "var(--ts-coral)" }} />
    </Stage>
  ),
  LangChain: (
    <Stage slug="langchain">
      <Dot x="16%" y="36%" w="18%" h="28%" anim="wave" style={{ border: "3px solid var(--ts-coral)" }} />
      <Dot x="40%" y="30%" w="18%" h="28%" anim="wave" delay={-0.5} style={{ border: "3px solid var(--ts-green)" }} />
      <Dot x="64%" y="36%" w="18%" h="28%" anim="wave" delay={-1} style={{ border: "3px solid var(--ts-blue)" }} />
      <El x="28%" y="51%" w="12%" h="2px" anim="flow-x" style={{ background: "var(--ts-coral)" }} />
      <El x="52%" y="45%" w="12%" h="2px" anim="flow-x" delay={-0.4} style={{ background: "var(--ts-green)" }} />
      <El x="38%" y="68%" w="24%" h="8%" anim="float" style={{ border: "1px solid var(--ts-line-strong)", background: "var(--ts-paper)" }} t="chain" />
    </Stage>
  ),
  "LLM integration": (
    <Stage slug="llm">
      <Dot x="8%" y="20%" w="10%" h="18%" anim="pulse" style={{ border: "2px solid var(--ts-blue)" }} />
      <Dot x="8%" y="48%" w="10%" h="18%" anim="pulse" delay={-0.3} style={{ border: "2px solid var(--ts-coral)" }} />
      <Dot x="8%" y="74%" w="10%" h="18%" anim="pulse" delay={-0.6} style={{ border: "2px solid var(--ts-green)" }} />
      <El x="24%" y="26%" w="18%" h="2px" anim="flow-x" style={{ background: "var(--ts-line-strong)" }} />
      <El x="24%" y="52%" w="22%" h="2px" anim="flow-x" delay={-0.4} style={{ background: "var(--ts-line-strong)" }} />
      <El x="24%" y="78%" w="18%" h="2px" anim="flow-x" delay={-0.8} style={{ background: "var(--ts-line-strong)" }} />
      <El x="46%" y="24%" w="26%" h="50%" anim="float" style={{ border: "2px solid var(--ts-purple)", background: "var(--ts-paper)" }} t="LLM" />
      <El x="78%" y="30%" w="12%" h="6%" anim="scan-y" style={{ background: "var(--ts-purple)", opacity: 0.7 }} />
      <El x="78%" y="48%" w="12%" h="6%" anim="scan-y" delay={-0.4} style={{ background: "var(--ts-coral)", opacity: 0.7 }} />
      <El x="78%" y="66%" w="12%" h="6%" anim="scan-y" delay={-0.8} style={{ background: "var(--ts-blue)", opacity: 0.7 }} />
    </Stage>
  ),
  RAGAS: (
    <Stage slug="ragas">
      <Dot x="34%" y="12%" w="30%" h="48%" anim="spin-rev" style={{ border: "3px dashed var(--ts-coral)" }} />
      <El x="44%" y="29%" w="10%" h="14%" anim="pulse" t="✓" style={{ color: "var(--ts-green)" }} />
      <El x="16%" y="22%" w="12%" h="60%" style={{ border: "1px solid var(--ts-line-strong)", background: "var(--ts-paper)" }}>
        <span className="p2-tech-meter p2-tech-meter--a" />
      </El>
      <El x="68%" y="22%" w="12%" h="60%" style={{ border: "1px solid var(--ts-line-strong)", background: "var(--ts-paper)" }}>
        <span className="p2-tech-meter p2-tech-meter--b" />
      </El>
      <El x="72%" y="66%" w="8%" h="8%" anim="pulse" style={{ border: "1px solid var(--ts-coral)", borderRadius: "50%" }} />
      <El x="22%" y="66%" w="8%" h="8%" anim="pulse" delay={-0.4} style={{ border: "1px solid var(--ts-blue)", borderRadius: "50%" }} />
    </Stage>
  ),
  MCP: (
    <Stage slug="mcp">
      <Dot x="32%" y="12%" w="34%" h="56%" anim="spin" style={{ border: "2px dashed var(--ts-teal)" }} />
      <El x="41%" y="31%" w="16%" h="20%" anim="pulse" style={{ border: "2px solid var(--ts-teal)", background: "var(--ts-paper)" }} t="MCP" />
      <Dot x="12%" y="18%" w="8%" h="14%" anim="pulse" style={{ background: "var(--ts-teal)" }} />
      <Dot x="78%" y="18%" w="8%" h="14%" anim="pulse" delay={-0.4} style={{ background: "var(--ts-coral)" }} />
      <Dot x="12%" y="62%" w="8%" h="14%" anim="pulse" delay={-0.8} style={{ background: "var(--ts-blue)" }} />
      <Dot x="78%" y="62%" w="8%" h="14%" anim="pulse" delay={-1.2} style={{ background: "var(--ts-gold)" }} />
      <El x="20%" y="33%" w="12%" h="2px" anim="flow-x" style={{ background: "var(--ts-line-strong)" }} />
      <El x="68%" y="73%" w="12%" h="2px" anim="flow-x" delay={-0.5} style={{ background: "var(--ts-line-strong)" }} />
    </Stage>
  ),

  // ── Infrastructure ──────────────────────────────────────────────────
  Docker: (
    <Stage slug="docker">
      <El x="18%" y="48%" w="64%" h="24%" anim="float" style={{ background: "var(--ts-blue)", borderRadius: "10px 40px 36px 14px" }} />
      <El x="30%" y="32%" w="14%" h="14%" anim="float" delay={-0.3} style={{ background: "var(--ts-blue)", border: "1px solid var(--ts-paper)" }} />
      <El x="46%" y="32%" w="14%" h="14%" anim="float" delay={-0.5} style={{ background: "var(--ts-blue)", border: "1px solid var(--ts-paper)" }} />
      <El x="62%" y="32%" w="14%" h="14%" anim="float" delay={-0.7} style={{ background: "var(--ts-blue)", border: "1px solid var(--ts-paper)" }} />
      <El x="38%" y="18%" w="14%" h="14%" anim="float" delay={-0.9} style={{ background: "var(--ts-blue)", border: "1px solid var(--ts-paper)" }} />
      <Dot x="74%" y="16%" w="8px" h="8px" anim="pulse" style={{ background: "var(--ts-cyan)" }} />
      <El x="14%" y="78%" w="72%" h="2px" anim="wave" style={{ background: "var(--ts-cyan)" }} />
    </Stage>
  ),
  "Docker Compose": (
    <Stage slug="docker-compose">
      <El x="14%" y="22%" w="18%" h="44%" anim="float" style={{ border: "2px solid var(--ts-blue)", background: "var(--ts-paper)" }} t="web" />
      <El x="41%" y="22%" w="18%" h="44%" anim="float" delay={-0.4} style={{ border: "2px solid var(--ts-blue)", background: "var(--ts-paper)" }} t="api" />
      <El x="68%" y="22%" w="18%" h="44%" anim="float" delay={-0.8} style={{ border: "2px solid var(--ts-blue)", background: "var(--ts-paper)" }} t="db" />
      <El x="32%" y="43%" w="10%" h="2px" anim="flow-x" style={{ background: "var(--ts-cyan)" }} />
      <El x="59%" y="43%" w="10%" h="2px" anim="flow-x" delay={-0.5} style={{ background: "var(--ts-cyan)" }} />
      <El x="32%" y="72%" w="36%" h="8%" anim="pulse" style={{ border: "1px solid var(--ts-cyan)", background: "var(--ts-paper)" }} t="compose.yaml" />
      <El x="40%" y="10%" w="22%" h="2px" anim="draw" style={{ background: "var(--ts-blue)" }} />
    </Stage>
  ),
  "GitHub Actions": (
    <Stage slug="actions">
      <El x="16%" y="18%" w="20%" h="14%" anim="float" style={{ border: "2px solid var(--ts-ink)", background: "var(--ts-paper)" }} t="push" />
      <El x="40%" y="40%" w="20%" h="14%" anim="pulse" style={{ border: "2px solid var(--ts-green)", background: "var(--ts-paper)" }} t="build" />
      <El x="64%" y="64%" w="20%" h="14%" anim="float" delay={-0.5} style={{ border: "2px solid var(--ts-green)", background: "var(--ts-paper)" }} t="deploy" />
      <El x="36%" y="32%" w="14%" h="2px" anim="draw" style={{ background: "var(--ts-green)" }} />
      <El x="60%" y="56%" w="14%" h="2px" anim="draw" delay={-0.4} style={{ background: "var(--ts-green)" }} />
      <El x="44%" y="72%" w="12%" h="12%" anim="pop" t="✓" style={{ color: "var(--ts-green)" }} />
    </Stage>
  ),
  OpenTelemetry: (
    <Stage slug="opentelemetry">
      <El x="14%" y="18%" w="26%" h="12%" anim="draw" style={{ background: "var(--ts-blue)", opacity: 0.85 }} />
      <El x="28%" y="34%" w="42%" h="12%" anim="draw" delay={-0.3} style={{ background: "var(--ts-cyan)", opacity: 0.8 }} />
      <El x="46%" y="50%" w="18%" h="12%" anim="draw" delay={-0.6} style={{ background: "var(--ts-coral)", opacity: 0.85 }} />
      <El x="32%" y="66%" w="32%" h="12%" anim="draw" delay={-0.9} style={{ background: "var(--ts-blue)", opacity: 0.65 }} />
      <Dot x="78%" y="32%" w="10px" h="10px" anim="ripple" style={{ border: "2px solid var(--ts-cyan)" }} />
      <Dot x="66%" y="62%" w="8px" h="8px" anim="pulse" style={{ background: "var(--ts-coral)" }} />
    </Stage>
  ),
  Linux: (
    <Stage slug="linux">
      <El x="16%" y="16%" w="68%" h="66%" anim="float" style={{ border: "2px solid var(--ts-ink)", background: "var(--ts-paper)" }}>
        <span className="p2-tech-window-bar" />
      </El>
      <El x="24%" y="34%" w="18%" h="10%" anim="blink" t="$_" style={{ color: "var(--ts-green)" }} />
      <El x="44%" y="38%" w="24%" h="2px" anim="draw" style={{ background: "var(--ts-ink)" }} />
      <El x="24%" y="54%" w="30%" h="2px" anim="draw" delay={-0.4} style={{ background: "var(--ts-line-strong)" }} />
      <El x="60%" y="52%" w="18%" h="16%" anim="pulse" style={{ border: "1px solid var(--ts-ink)", background: "var(--ts-paper)" }} t="root" />
      <Dot x="80%" y="24%" w="8px" h="8px" anim="pulse" style={{ background: "var(--ts-gold)" }} />
    </Stage>
  ),
  Bash: (
    <Stage slug="bash">
      <El x="18%" y="24%" w="16%" h="42%" anim="pulse" t="$" style={{ color: "var(--ts-green)" }} />
      <El x="38%" y="26%" w="26%" h="2px" anim="draw" style={{ background: "var(--ts-ink)" }} />
      <El x="38%" y="42%" w="20%" h="2px" anim="draw" delay={-0.3} style={{ background: "var(--ts-line-strong)" }} />
      <El x="38%" y="58%" w="14%" h="2px" anim="draw" delay={-0.6} style={{ background: "var(--ts-cyan)" }} />
      <El x="66%" y="36%" w="12%" h="2px" anim="flow-x" style={{ background: "var(--ts-coral)" }} />
      <El x="66%" y="54%" w="18%" h="8%" anim="float" style={{ border: "1px solid var(--ts-green)", background: "var(--ts-paper)" }} t="pipe" />
      <El x="80%" y="28%" w="4%" h="18%" anim="blink" style={{ background: "var(--ts-green)" }} />
    </Stage>
  ),

  // ── Practices ───────────────────────────────────────────────────────
  pytest: (
    <Stage slug="pytest">
      <El x="18%" y="20%" w="22%" h="24%" anim="pop" t="✓" style={{ border: "2px solid var(--ts-green)", background: "var(--ts-paper)", color: "var(--ts-green)" }} />
      <El x="46%" y="20%" w="22%" h="24%" anim="pop" delay={-0.4} t="✓" style={{ border: "2px solid var(--ts-green)", background: "var(--ts-paper)", color: "var(--ts-green)" }} />
      <El x="18%" y="52%" w="22%" h="24%" anim="pop" delay={-0.8} t="✓" style={{ border: "2px solid var(--ts-green)", background: "var(--ts-paper)", color: "var(--ts-green)" }} />
      <El x="46%" y="52%" w="22%" h="24%" anim="pulse" t="test" style={{ border: "1px solid var(--ts-green)", background: "var(--ts-paper)", color: "var(--ts-green)" }} />
      <El x="74%" y="26%" w="16%" h="8%" anim="slide" style={{ border: "1px solid var(--ts-line-strong)", background: "var(--ts-paper)" }} t="assert" />
      <Dot x="78%" y="56%" w="10px" h="10px" anim="pulse" style={{ background: "var(--ts-green)" }} />
    </Stage>
  ),
  Alembic: (
    <Stage slug="alembic">
      <El x="42%" y="12%" w="2px" h="68%" anim="draw" style={{ background: "var(--ts-line-strong)" }} />
      <Dot x="38%" y="12%" w="12%" h="20%" anim="float" style={{ border: "2px solid var(--ts-blue)", background: "var(--ts-paper)" }} />
      <Dot x="38%" y="46%" w="12%" h="20%" anim="float" delay={-0.5} style={{ border: "2px solid var(--ts-coral)", background: "var(--ts-paper)" }} />
      <El x="44%" y="38%" w="18%" h="2px" style={{ background: "var(--ts-line-strong)" }} />
      <El x="60%" y="28%" w="20%" h="12%" anim="slide" style={{ border: "1px solid var(--ts-blue)", background: "var(--ts-paper)" }} t="rev 01" />
      <El x="60%" y="58%" w="20%" h="12%" anim="slide" delay={-0.4} style={{ border: "1px solid var(--ts-coral)", background: "var(--ts-paper)" }} t="rev 02" />
      <El x="14%" y="70%" w="16%" h="8%" anim="pulse" style={{ border: "1px dashed var(--ts-blue)", background: "var(--ts-paper)" }} t="upgrade" />
    </Stage>
  ),
  Vitest: (
    <Stage slug="vitest">
      <El x="24%" y="14%" w="22%" h="68%" anim="float" t="V" style={{ color: "var(--ts-green)", border: "2px solid var(--ts-green)", background: "var(--ts-paper)" }} />
      <El x="52%" y="18%" w="14%" h="30%" anim="pulse" className="p2-tech-bolt" style={{ background: "var(--ts-gold)" }} />
      <Dot x="56%" y="56%" w="18%" h="28%" anim="ripple" style={{ border: "2px solid var(--ts-green)" }} />
      <El x="68%" y="42%" w="18%" h="8%" anim="slide" style={{ border: "1px solid var(--ts-green)", background: "var(--ts-paper)" }} t="watch" />
      <Dot x="50%" y="30%" w="7px" h="7px" anim="pulse" style={{ background: "var(--ts-green)" }} />
    </Stage>
  ),
  "cargo test": (
    <Stage slug="cargo">
      <Dot x="18%" y="18%" w="34%" h="54%" anim="spin" style={{ border: "3px dashed var(--ts-coral)" }} />
      <El x="26%" y="34%" w="18%" h="14%" t="rs" style={{ color: "var(--ts-coral)" }} />
      <El x="58%" y="24%" w="12%" h="14%" anim="pop" t="✓" style={{ color: "var(--ts-green)" }} />
      <El x="72%" y="24%" w="12%" h="14%" anim="pop" delay={-0.4} t="✓" style={{ color: "var(--ts-green)" }} />
      <El x="58%" y="52%" w="26%" h="12%" anim="pulse" style={{ border: "1px solid var(--ts-green)", background: "var(--ts-paper)" }} t="test" />
      <El x="60%" y="72%" w="20%" h="2px" anim="draw" style={{ background: "var(--ts-coral)" }} />
    </Stage>
  ),
  k6: (
    <Stage slug="k6">
      <El x="14%" y="56%" w="12%" h="24%" anim="pulse" style={{ background: "var(--ts-blue)" }} />
      <El x="30%" y="44%" w="12%" h="36%" anim="pulse" delay={-0.2} style={{ background: "var(--ts-blue)" }} />
      <El x="46%" y="32%" w="12%" h="48%" anim="pulse" delay={-0.4} style={{ background: "var(--ts-cyan)" }} />
      <El x="62%" y="20%" w="12%" h="60%" anim="pulse" delay={-0.6} style={{ background: "var(--ts-coral)" }} />
      <El x="12%" y="50%" w="68%" h="2px" anim="draw" style={{ background: "var(--ts-ink)", rotate: "-22deg" }} />
      <Dot x="78%" y="26%" w="10px" h="10px" anim="ripple" style={{ border: "2px solid var(--ts-coral)" }} />
      <El x="42%" y="8%" w="18%" h="8%" anim="float" t="k6" style={{ color: "var(--ts-coral)" }} />
    </Stage>
  ),
  Git: (
    <Stage slug="git">
      <El x="36%" y="14%" w="2px" h="68%" style={{ background: "var(--ts-ink)" }} />
      <El x="36%" y="40%" w="26%" h="2px" style={{ background: "var(--ts-ink)" }} />
      <El x="60%" y="22%" w="2px" h="40%" anim="draw" style={{ background: "var(--ts-coral)" }} />
      <Dot x="31%" y="14%" w="10%" h="18%" anim="pulse" style={{ background: "var(--ts-ink)" }} />
      <Dot x="31%" y="44%" w="10%" h="18%" anim="pulse" delay={-0.5} style={{ background: "var(--ts-coral)" }} />
      <Dot x="31%" y="72%" w="10%" h="18%" anim="pulse" delay={-1} style={{ background: "var(--ts-blue)" }} />
      <Dot x="58%" y="14%" w="8%" h="14%" anim="float" style={{ border: "2px solid var(--ts-coral)", background: "var(--ts-paper)" }} />
      <El x="70%" y="42%" w="18%" h="8%" anim="slide" style={{ border: "1px solid var(--ts-line-strong)", background: "var(--ts-paper)" }} t="merge" />
    </Stage>
  ),
  Odoo: (
    <Stage slug="odoo">
      <El x="26%" y="20%" w="16%" h="26%" anim="float" style={{ background: "var(--ts-purple)", borderRadius: "4px" }} />
      <El x="44%" y="20%" w="16%" h="26%" anim="float" delay={-0.3} style={{ background: "var(--ts-purple)", opacity: 0.8, borderRadius: "4px" }} />
      <El x="62%" y="20%" w="16%" h="26%" anim="float" delay={-0.6} style={{ background: "var(--ts-purple)", opacity: 0.6, borderRadius: "4px" }} />
      <El x="26%" y="52%" w="16%" h="26%" anim="float" delay={-0.9} style={{ background: "var(--ts-purple)", opacity: 0.65, borderRadius: "4px" }} />
      <El x="44%" y="52%" w="16%" h="26%" anim="pulse" style={{ background: "var(--ts-purple)", borderRadius: "4px" }} t="ERP" />
      <El x="62%" y="52%" w="16%" h="26%" anim="float" delay={-0.2} style={{ background: "var(--ts-purple)", opacity: 0.75, borderRadius: "4px" }} />
      <Dot x="82%" y="36%" w="9%" h="16%" anim="ripple" style={{ border: "2px solid var(--ts-purple)" }} />
    </Stage>
  ),
  Postman: (
    <Stage slug="postman">
      <El x="10%" y="26%" w="32%" h="42%" anim="float" style={{ border: "2px solid var(--ts-coral)", background: "var(--ts-paper)" }}>
        <span className="p2-tech-envelope" />
      </El>
      <El x="46%" y="44%" w="18%" h="2px" anim="flow-x" style={{ background: "var(--ts-coral)" }} />
      <El x="44%" y="38%" w="10%" h="14%" anim="slide" t="→" style={{ color: "var(--ts-coral)" }} />
      <Dot x="64%" y="22%" w="24%" h="52%" anim="pulse" style={{ border: "2px solid var(--ts-green)", background: "var(--ts-paper)" }} />
      <El x="69%" y="34%" w="14%" h="2px" anim="draw" style={{ background: "var(--ts-green)" }} />
      <El x="69%" y="48%" w="10%" h="2px" anim="draw" delay={-0.4} style={{ background: "var(--ts-line-strong)" }} />
      <El x="69%" y="62%" w="12%" h="2px" anim="draw" delay={-0.8} style={{ background: "var(--ts-line-strong)" }} />
    </Stage>
  ),
};

export const TECH_SCENE_NAMES = Object.keys(SCENES);

export function TechScene({
  tech,
  fallback,
}: {
  tech: string;
  fallback?: ReactNode;
}) {
  return SCENES[tech] ?? fallback ?? null;
}
