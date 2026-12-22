import { create } from "zustand";

export const useStore = create((set) => ({
  tasks: [{ title: "Test task", state: "OnGoing" }],
  addTask: (title, state) =>
    set((store) => ({ tasks: [...store.tasks, { title, state }] })),
}));
