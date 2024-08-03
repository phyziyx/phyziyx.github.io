"use client";

import { Button } from "@nextui-org/button";

import { SolarDownloadSquareBold } from "./icons";

export function DownloadButton() {
  return (
    <Button
      startContent={<SolarDownloadSquareBold />}
      variant="flat"
      onClick={() => window.open(`download/cv_public.pdf`)}
    >
      Download CV
    </Button>
  );
}
