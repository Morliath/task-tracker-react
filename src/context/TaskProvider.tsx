import { createContext, useContext, useState, type ReactNode } from "react";
import type { TaskItemData } from "../components/TaskItem";
import { addWeeks, eachDayOfInterval, endOfWeek, isSameDay, startOfWeek } from "date-fns";
import { useLocalStorage } from "../hooks/useLocalStorage";

type Context = {
  tasks: TaskItemData[];
  visibleDates: Date[];
  addTask: (name: string)=>void;
  deleteTask: (id: string) => void;
  toggleTask: (id: string, date: Date) => void;
  onNext: () => void;
  onPrev: () => void;
}

type TaskProviderProps = {
  children: ReactNode
}

export const TaskContext = createContext<null | Context>(null);

export function TaskProvider({children}: TaskProviderProps) {
  const [tasks, setTasks] = useLocalStorage<TaskItemData[]>("Tasks", []);
  const [weekOffset, setWeekOffset] = useState(0);

  const week = addWeeks(new Date(), weekOffset);
  const visibleDates = eachDayOfInterval({
    start: startOfWeek(week, { weekStartsOn: 1}),
    end: endOfWeek(week, { weekStartsOn: 1})
  });

  function onNext() {
    setWeekOffset(weekOffset => weekOffset + 1)
  }

  function onPrev() {
    setWeekOffset(weekOffset => weekOffset - 1)
  }

  function addTask(name: string) {
    setTasks(curr => [...curr, {id: crypto.randomUUID(), name, completions: []}]);
  }

  function deleteTask(id: string) {
    setTasks(curr => curr.filter(task => task.id !== id));
  }

  function toggleTask(id: string, date: Date) {
    setTasks(curr =>
      curr.map(task => {
        if(task.id !== id) return task;
        const isDone = task.completions.some(c=>isSameDay(c,date));
        const completions = isDone
          ? task.completions.filter(c=>!isSameDay(c,date))
          : [...task.completions, date]
        return { ...task, completions }
      })
    );
  }
  
  return <TaskContext value={{tasks, visibleDates, addTask, deleteTask, toggleTask, onNext, onPrev}}>{children}</TaskContext>
}

export function useTask() {
  const taskContext = useContext(TaskContext)
  if (taskContext == null) throw new Error('Null context')
    return taskContext;
}