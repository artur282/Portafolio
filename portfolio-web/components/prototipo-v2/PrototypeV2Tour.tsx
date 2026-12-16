"use client";

import "driver.js/dist/driver.css";
import type { Driver, DriveStep } from "driver.js";
import { useEffect, useRef, useState } from "react";

import type { Locale } from "@/content/types";
import { V2_INTERACTION_COPY } from "@/lib/prototipo-v2-interactions";
import { DossierIcon } from "./DossierIcon";

export function PrototypeV2Tour({
  locale,
  className = "p2-btn p2-btn--ghost",
}: {
  locale: Locale;
  className?: string;
}) {
  const [hasToured, setHasToured] = useState(false);
  const driverRef = useRef<Driver | null>(null);
  const aliveRef = useRef(true);
  const tour = V2_INTERACTION_COPY[locale].tour;

  useEffect(() => {
    aliveRef.current = true;
    return () => {
      aliveRef.current = false;
      driverRef.current?.destroy();
      driverRef.current = null;
    };
  }, []);

  const startTour = async () => {
    if (typeof window === "undefined") return;
    driverRef.current?.destroy();
    const { driver } = await import("driver.js");
    if (!aliveRef.current) return;

    const architectureTarget =
      document.querySelector<HTMLElement>("[data-p2-tour='architecture']") ??
      document.querySelector<HTMLElement>("#p2-projects .p2-case");
    const noteTarget =
      document.querySelector<HTMLElement>("[data-p2-tour='note']") ??
      document.querySelector<HTMLElement>("#p2-blog");

    const allSteps: DriveStep[] = [
      {
        element: ".p2-map-panel",
        popover: {
          title: tour.steps.map.title,
          description: tour.steps.map.description,
          side: "left",
          align: "center",
        },
      },
      {
        element: "#p2-profile .p2-sheet",
        popover: {
          title: tour.steps.profile.title,
          description: tour.steps.profile.description,
          side: "left",
          align: "center",
        },
      },
      {
        element: architectureTarget ?? "#p2-projects",
        popover: {
          title: tour.steps.architecture.title,
          description: tour.steps.architecture.description,
          side: "top",
          align: "center",
        },
      },
      {
        element: ".p2-demo-bench",
        popover: {
          title: tour.steps.demos.title,
          description: tour.steps.demos.description,
          side: "top",
          align: "center",
        },
      },
      {
        element: noteTarget ?? "#p2-blog",
        popover: {
          title: tour.steps.note.title,
          description: tour.steps.note.description,
          side: "top",
          align: "center",
        },
      },
      {
        element: "#p2-contact .p2-contact-actions",
        popover: {
          title: tour.steps.contact.title,
          description: tour.steps.contact.description,
          side: "top",
          align: "center",
        },
      },
    ];
    const steps = allSteps.filter((step) => Boolean(step.element));

    const tourDriver = driver({
      showProgress: true,
      progressText: tour.progressText,
      nextBtnText: tour.next,
      prevBtnText: tour.previous,
      doneBtnText: tour.done,
      closeBtnLabel: tour.close,
      overlayColor: "#13202b",
      overlayOpacity: 0.74,
      stagePadding: 8,
      stageRadius: 2,
      smoothScroll: true,
      allowClose: true,
      popoverClass: "p2-tour-popover",
      steps,
      onDestroyed: () => {
        driverRef.current = null;
      },
    });

    driverRef.current = tourDriver;
    setHasToured(true);
    tourDriver.drive();
  };

  return (
    <button type="button" className={className} onClick={() => void startTour()}>
      <DossierIcon name="play" size={14} />
      {hasToured ? tour.restart : tour.start}
    </button>
  );
}
