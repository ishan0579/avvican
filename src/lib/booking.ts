"use client";

import { useSyncExternalStore } from "react";

export type BookingDraft = {
  destIndex: number;
  checkin: string;
  checkout: string;
  guests: number;
  roomId: string;
};

// Single source of truth shared by the hero widget and the booking flow.
let state: BookingDraft = {
  destIndex: 0,
  checkin: "",
  checkout: "",
  guests: 2,
  roomId: "ocean-front",
};

const listeners = new Set<() => void>();

export function setBooking(patch: Partial<BookingDraft>) {
  state = { ...state, ...patch };
  listeners.forEach((fn) => fn());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

// `state` is a stable reference between updates, so useSyncExternalStore is happy
// and SSR/client snapshots match (no hydration mismatch).
export function useBooking(): BookingDraft {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => state,
  );
}
