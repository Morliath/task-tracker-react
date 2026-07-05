import { TaskForm } from "./components/TaskForm"
import { TaskList } from "./components/TaskList"
import { Header } from "./components/Header"
import { TaskProvider } from "./context/TaskProvider";

export default function App() {
  return <div className="max-w-2xl mx-auto p-4 flex flex-col gap-4">
      <TaskProvider>
        <Header/>
        <TaskForm/>
        <TaskList/>
      </TaskProvider>
    </div>
}
