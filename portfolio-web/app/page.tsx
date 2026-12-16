import { de, en, es } from "@/content";
import { PrototypeV2App } from "@/components/prototipo-v2/PrototypeV2App";

export default function HomePage() {
  return <PrototypeV2App content={{ es, en, de }} />;
}
