import { Header } from "@/components/layout/Header";
import { StretchGuide } from "@/components/stretch/StretchGuide";

export default function StretchPage() {
  return (
    <>
      <Header title="스트레칭 가이드" subtitle="목 · 어깨 · 허리를 차례로 풀어요" />
      <StretchGuide />
    </>
  );
}
