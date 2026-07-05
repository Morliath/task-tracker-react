import { format, isToday } from "date-fns";
import { useTask } from "../context/TaskProvider";
import { Button } from "./Button";

export function Header() {
  const { tasks, visibleDates, onNext, onPrev } = useTask();
  const doneToday = tasks.filter(t => t.completions.some(c => isToday(c))).length;
  const dateRange = `${format(visibleDates[0], 'MMM d')} - ${format(visibleDates[6], 'MMM d')}`
  return <header className="flex items-center justify-between">
    <div className="flex flex-col gap-1">
      <h1 className="text-3x1 font-bold">Task Tracker</h1>
      <span className="text-zinc-400 text-sm">{doneToday} / {tasks.length} done today</span>
    </div>
    <div className="flex flex-col gap-1 items-end">
      <span className="text-zinc-400 text-sm">{dateRange}</span>
      <div className="flex items-center gap-3">
        <Button onClick={onPrev}>Prev</Button>
        <Button onClick={onNext} disabled={visibleDates.some(d => isToday(d))}>Next</Button>
      </div>
    </div>
  </header>
}