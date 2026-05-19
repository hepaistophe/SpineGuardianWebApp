"use client";

import Image from "next/image";
import { MASCOT_ALT, MASCOT_IMAGE } from "@/lib/mascot";

interface MascotImageProps {
  width: number;
  height: number;
  className?: string;
  priority?: boolean;
}

/** 투명 배경 마스코트 — src는 lib/mascot.ts 에서 일괄 관리 */
export function MascotImage({
  width,
  height,
  className = "object-contain drop-shadow-lg",
  priority = false,
}: MascotImageProps) {
  return (
    <Image
      src={MASCOT_IMAGE}
      alt={MASCOT_ALT}
      width={width}
      height={height}
      className={className}
      priority={priority}
    />
  );
}
