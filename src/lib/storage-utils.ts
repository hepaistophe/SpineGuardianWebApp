import { STORAGE_KEYS } from "@/lib/constants";

export type StorageKey = (typeof STORAGE_KEYS)[keyof typeof STORAGE_KEYS];

/** SSR-safe: 브라우저 환경인지 확인 */
export function isBrowser(): boolean {
  return typeof window !== "undefined";
}

/**
 * localStorage에서 JSON 데이터를 안전하게 읽습니다.
 * parse 실패 시 fallback을 반환합니다.
 */
export function getStorageData<T>(key: StorageKey, fallback: T): T {
  if (!isBrowser()) return fallback;

  try {
    const raw = localStorage.getItem(key);
    if (raw === null || raw === "") return fallback;

    const parsed: unknown = JSON.parse(raw);
    if (parsed === null || typeof parsed !== "object") return fallback;

    return { ...fallback, ...(parsed as Record<string, unknown>) } as T;
  } catch {
    return fallback;
  }
}

/**
 * localStorage에 JSON 데이터를 안전하게 저장합니다.
 */
export function setStorageData<T>(key: StorageKey, value: T): boolean {
  if (!isBrowser()) return false;

  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

/** 단일 키 또는 전체 앱 데이터 삭제 */
export function clearStorageData(key?: StorageKey): boolean {
  if (!isBrowser()) return false;

  try {
    if (key) {
      localStorage.removeItem(key);
    } else {
      Object.values(STORAGE_KEYS).forEach((k) => localStorage.removeItem(k));
    }
    return true;
  } catch {
    return false;
  }
}
