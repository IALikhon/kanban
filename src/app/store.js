import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useStore = create(
  persist(
    (set) => ({
      tasks: [],
      draggedTask: null,

      addTask: (title, state) => {
        if (title.trim().length === 0) {
          return;
        }

        set((store) => ({ tasks: [...store.tasks, { title, state }] }));
      },

      deleteTask: (title) =>
        set((store) => ({
          tasks: store.tasks.filter((task) => task.title !== title),
        })),

      setDraggedTask: (title) => set({ draggedTask: title }),

      moveTask: (title, state) =>
        set((store) => ({
          tasks: store.tasks.map((task) =>
            task.title === title ? { title, state } : task,
          ),
        })),
    }),
    {
      name: "Tasks-storage",
    },
  ),
);
