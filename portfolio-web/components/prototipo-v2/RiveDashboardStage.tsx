"use client";

import { RuntimeLoader } from "@rive-app/canvas";
import {
  useRive,
  useViewModel,
  useViewModelInstance,
  useViewModelInstanceColor,
  useViewModelInstanceEnum,
  useViewModelInstanceNumber,
  useViewModelInstanceString,
} from "@rive-app/react-canvas";
import { useEffect } from "react";

import type { Locale } from "@/content/types";
import {
  V2_INTERACTION_COPY,
  V2_SCENARIO_VALUES,
} from "@/lib/prototipo-v2-interactions";
import { publicPath } from "@/lib/paths";

RuntimeLoader.setWasmUrl(publicPath("/prototipo-v2/rive/rive.wasm"));

export function RiveDashboardStage({
  locale,
  scenario,
}: {
  locale: Locale;
  scenario: number;
}) {
  const riveCopy = V2_INTERACTION_COPY[locale].rive;
  const { rive, RiveComponent } = useRive({
    src: publicPath("/prototipo-v2/rive/stocks.riv"),
    artboard: "Main",
    stateMachine: "State Machine 1",
    autoplay: true,
    autoBind: false,
  });

  const viewModel = useViewModel(rive, { name: "Dashboard" });
  const instance = useViewModelInstance(viewModel, { rive });

  const { setValue: setTitle } = useViewModelInstanceString("title", instance);
  const { setValue: setLogoShape } = useViewModelInstanceEnum("logoShape", instance);
  const { setValue: setRootColor } = useViewModelInstanceColor("rootColor", instance);
  const { setValue: setFirstName } = useViewModelInstanceString("apple/name", instance);
  const { setValue: setSecondName } = useViewModelInstanceString("microsoft/name", instance);
  const { setValue: setThirdName } = useViewModelInstanceString("tesla/name", instance);
  const { setValue: setFirstValue } = useViewModelInstanceNumber("apple/stockChange", instance);
  const { setValue: setSecondValue } = useViewModelInstanceNumber(
    "microsoft/stockChange",
    instance,
  );
  const { setValue: setThirdValue } = useViewModelInstanceNumber("tesla/stockChange", instance);

  useEffect(() => {
    setTitle?.(riveCopy.labels.title);
    setLogoShape?.("triangle");
    setRootColor?.(0xffd65a3a);
    setFirstName?.(riveCopy.labels.first);
    setSecondName?.(riveCopy.labels.second);
    setThirdName?.(riveCopy.labels.third);
  }, [
    riveCopy,
    setFirstName,
    setLogoShape,
    setRootColor,
    setSecondName,
    setThirdName,
    setTitle,
  ]);

  useEffect(() => {
    const values =
      V2_SCENARIO_VALUES[scenario % V2_SCENARIO_VALUES.length] ?? V2_SCENARIO_VALUES[0];
    if (!values) return;
    setFirstValue?.(values[0] ?? 0);
    setSecondValue?.(values[1] ?? 0);
    setThirdValue?.(values[2] ?? 0);
  }, [scenario, setFirstValue, setSecondValue, setThirdValue]);

  return (
    <RiveComponent
      className="p2-rive-canvas"
      aria-label={`${riveCopy.title} — ${riveCopy.scenarios[scenario] ?? ""}`}
      role="img"
    />
  );
}
