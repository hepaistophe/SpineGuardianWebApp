"use client";

import { useRouter } from "next/navigation";
import { MascotImage } from "@/components/mascot/MascotImage";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Modal } from "@/components/ui/Modal";

interface StretchAlertModalProps {
  open: boolean;
  onSnooze: () => void;
  onNow: () => void;
}

export function StretchAlertModal({
  open,
  onSnooze,
  onNow,
}: StretchAlertModalProps) {
  const router = useRouter();

  const handleNow = () => {
    onNow();
    router.push("/stretch");
  };

  return (
    <Modal open={open}>
      <Card hover={false} className="text-center">
        <section className="mx-auto mb-4 flex h-28 w-28 items-center justify-center animate-wiggle">
          <MascotImage width={112} height={112} />
        </section>
        <h2 className="text-xl font-bold text-slate-800 dark:text-white">
          스트레칭 할 시간이에요!
        </h2>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          잠깐 일어나 몸을 풀어 주세요. 척추가 고마워할 거예요
        </p>
        <section className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Button size="lg" className="flex-1" onClick={handleNow}>
            지금 할래
          </Button>
          <Button variant="secondary" size="lg" className="flex-1" onClick={onSnooze}>
            10분 뒤에
          </Button>
        </section>
      </Card>
    </Modal>
  );
}
