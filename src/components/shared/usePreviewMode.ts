"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const getSnapshot = () => new URLSearchParams(window.location.search).has("preview");
const getServerSnapshot = () => false;

/** True when a design is rendered inside the selection page's thumbnail iframe. */
export function usePreviewMode(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
