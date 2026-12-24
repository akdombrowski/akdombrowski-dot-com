"use client";
import "client-only";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

export default function useClient() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
