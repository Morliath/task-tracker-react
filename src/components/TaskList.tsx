import { useTask } from "../context/TaskProvider";
import { TaskItem } from "./TaskItem";

export function TaskList() {
  const { tasks } = useTask();
  
  if(tasks.length === 0) {
    return <p className="text-center text-zinc-500 py-12">No pending task found.</p>
  }
  return <div className="flex flex-col gap-3">
    {tasks.map(task => <TaskItem key={task.id} task={task}/>)}
  </div>
}
