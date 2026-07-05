import { useTask } from "../context/TaskProvider";
import { Button } from "./Button"
import { format, isFuture, isSameDay, subDays } from "date-fns"

export type TaskItemProps = {
  task: TaskItemData;
}

export type TaskItemData = {
    id: string;
    name: string;
    completions: Date[];
  }

export function TaskItem({task}: TaskItemProps) {
  const { deleteTask, toggleTask, visibleDates } = useTask();
  const streak = getStreak(task.completions);
  return (
    <div className="rounded-xl bg-zinc-800 p-4 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div className="flex gap-3 items-center">
          <span className="font-medium">{task.name}</span>
          { !!streak &&
            <span className="text-sm text-amber-400">* {streak}</span>
          }
        </div>
        <Button onClick={() => deleteTask(task.id)} variant="ghost-destructive" className="text-sm">Delete</Button>
      </div>
      <div className="flex gap-1.5">
        {visibleDates.map(date => (
          <Button
            className="flex flex-1 flex-col items-center gap-0.5 rounded-lg text-xs"
            key={date.toISOString()} disabled={isFuture(date)}
            onClick={() => toggleTask(task.id, date)}
            variant={task.completions.some(d => isSameDay(date, d))
              ? "primary"
              : "secondary"
            }
          >
            <span className="font-medium">{format(date, "EEE")}</span>
            <span className="font-medium"> {format(date, "d")}</span>
          </Button>
        ))}
      </div>
    </div>)
}


function getStreak(completions: Date[]) {
  let streak = 0;
  let date =  new Date()

  while (completions.some(c => isSameDay(c, date))) {
    streak++;
    date = subDays(date, 1);
  }

  return streak;
}