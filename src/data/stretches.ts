import { STRETCH_STEP_SECONDS } from "@/lib/constants";
import { stretchStepImage } from "@/lib/stretch-images";
import type { StretchCategoryId, StretchRoutine, StretchStep } from "@/types";

function step(
  category: StretchCategoryId,
  file: string,
  title: string,
  description: string,
): StretchStep {
  return {
    image: stretchStepImage(category, file),
    title,
    description,
    durationSeconds: STRETCH_STEP_SECONDS,
  };
}

export const STRETCH_ROUTINES: StretchRoutine[] = [
  {
    id: "neck",
    title: "목 스트레칭",
    subtitle: "긴장된 목을 부드럽게 풀어요",
    image: stretchStepImage("neck", "01-ceiling.png"),
    steps: [
      step("neck", "01-ceiling.png", "천천히 천장 보기", "턱을 살짝 당기며 천장을 바라봅니다. 15초간 유지하세요."),
      step("neck", "02-left.png", "좌측 목 늘리기", "왼쪽 귀를 왼쪽 어깨 쪽으로, 어깨는 고정한 채 천천히 기울입니다."),
      step("neck", "03-right.png", "우측 목 늘리기", "오른쪽 귀를 오른쪽 어깨 쪽으로, 반대편도 같은 방식으로 늘려 주세요."),
      step("neck", "04-chin-down.png", "고개 숙이기", "턱을 가슴 쪽으로 천천히 당겨 목 뒤쪽을 부드럽게 늘립니다."),
      step("neck", "05-rotate.png", "천천히 목 회전", "작은 원부터 크게, 시계·반시계 방향으로 목을 돌려 주세요."),
    ],
  },
  {
    id: "shoulder",
    title: "어깨 스트레칭",
    subtitle: "뭉친 어깨를 시원하게",
    image: stretchStepImage("shoulder", "01-roll.png"),
    steps: [
      step("shoulder", "01-roll.png", "어깨 돌리기", "어깨를 앞·뒤로 크게 원을 그리듯 5회씩 돌려 주세요."),
      step("shoulder", "02-arms-up.png", "양팔 위로 뻗기", "양팔을 머리 위로 뻗고 손바닥을 마주 보게 하며 몸을 길게 늘립니다."),
      step("shoulder", "03-cross-arm.png", "팔 교차 스트레칭", "한 팔을 가슴 앞으로 당기고 반대 손으로 잡아 15초 유지합니다."),
      step("shoulder", "04-trapezius.png", "승모근 이완", "어깨를 귀 쪽으로 올렸다가 5초간 천천히 내리며 이완합니다."),
      step("shoulder", "05-pull-back.png", "어깨 뒤로 젖히기", "가슴을 펴고 어깨날개를 모아 뒤로 당기듯 자세를 유지합니다."),
    ],
  },
  {
    id: "waist",
    title: "허리 스트레칭",
    subtitle: "앉아서 하는 허리 케어",
    image: stretchStepImage("waist", "01-twist.png"),
    steps: [
      step("waist", "01-twist.png", "허리 비틀기", "의자에 앉아 상체를 좌우로 천천히 비틀어 허리를 풀어 주세요."),
      step("waist", "02-forward-fold.png", "상체 숙이기", "무릎을 살짝 구부리고 상체를 앞으로 숙여 허리 뒤를 늘립니다."),
      step("waist", "03-knee-pull.png", "무릎 당기기", "앉은 자세에서 한쪽 무릎을 가슴 쪽으로 당겨 잠시 유지합니다."),
      step("waist", "04-pelvis.png", "골반 스트레칭", "골반을 좌우로 천천히 움직이며 하체 긴장을 풀어 주세요."),
      step("waist", "05-extend.png", "허리 펴기", "서거나 앉아 허리를 곧게 펴고 깊게 숨을 들이마십니다."),
    ],
  },
];

export const TOTAL_STRETCH_STEPS =
  STRETCH_ROUTINES.reduce((sum, r) => sum + r.steps.length, 0);
