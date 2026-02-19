// lib/modalEvents.ts
// Lightweight pub/sub for opening modals from anywhere (e.g. MainMenu → VisionMission).
// Uses native browser CustomEvent — no external library needed.

export type ModalKey = "peos" | "pos" | "psos";

export function openModal(key: ModalKey) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("open-modal", { detail: key }));
}

export function onOpenModal(handler: (key: ModalKey) => void) {
  if (typeof window === "undefined") return () => {};
  const listener = (e: Event) => handler((e as CustomEvent<ModalKey>).detail);
  window.addEventListener("open-modal", listener);
  return () => window.removeEventListener("open-modal", listener);
}
