import type { token } from "./type";

// src/utils/queryKeys.ts
export const queryKeys = {
  auth: {
    login: ["login"] as const,
  },
  notes: {
    notes: ["notes"] as const,
    all: (token: token) => ["notes", token] as const,
  },
  note: (noteId: number) => ['note', noteId] as const
};
