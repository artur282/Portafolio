import type { Metadata } from "next";

import { de, en, es } from "@/content";
import { PrototypeV2App } from "@/components/prototipo-v2/PrototypeV2App";
import "./prototipo-v2.css";

export const metadata: Metadata = {
  title: "Prototipo v2 · Dossier técnico",
  description: "Prototipo local v2: dossier técnico y arquitectura viva del portafolio de Luis Cruz.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function PrototypeV2Page() {
  return <PrototypeV2App content={{ es, en, de }} />;
}
