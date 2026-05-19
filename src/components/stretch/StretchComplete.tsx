"use client";

import { useRouter } from "next/navigation";
import { MascotImage } from "@/components/mascot/MascotImage";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export function StretchComplete() {
  const router = useRouter();

  return (
    <Card hover={false} className="animate-scale-in text-center">
      <figure className="mx-auto mb-4 flex h-36 w-36 items-center justify-center animate-float">
        <MascotImage width={144} height={144} />
      </figure>
      <p className="text-5xl animate-bounce">🎉</p>
      <h2 className="mt-4 text-2xl font-bold text-slate-800 dark:text-white">
        스트레칭 완료!
      </h2>
      <p className="mt-2 text-slate-500 dark:text-slate-400">
        15개 동작을 모두 마쳤어요. 몸이 한결 가벼워졌을 거예요!
      </p>
      <Button className="mt-8" size="lg" onClick={() => router.push("/")}>
        대시보드로
      </Button>
    </Card>
  );
}
