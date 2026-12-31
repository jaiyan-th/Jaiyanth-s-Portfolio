"use client";

import { useSyncExternalStore } from "react";
import { useReducedMotion } from "motion/react";

const noopSubscribe = () => () => {};

/**
 * SSR-safe wrapper around Motion's useReducedMotion().
 * Always returns false during SSR and the initial hydration pass so
 * server and client markup match, then reflects the user's preference immediately.
 */
export function useSafeReducedMotion(): boolean {
  const prefersReduced = useReducedMotion();
  const mounted = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  );
  return mounted ? Boolean(prefersReduced) : false;
}
