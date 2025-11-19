import { useContext, useEffect, useState } from "react";
import supabase from "./../../supabase-client";
import toast from "react-hot-toast";
import LogOut from "../auth/logOut/LogOut";
import { BounceLoader, ScaleLoader } from "react-spinners";
import Task from "../task/Task";
import { sessionContext } from "../../context/SessionUser";

function ToDo() {
  const [task, setTask] = useState("");
  const [isloading, setIsloading] = useState(false);
  const [tasks, setTasks] = useState([]);
  const { session } = useContext(sessionContext);
  const [taskLoading, setTaskLoading] = useState(false);
  const [DeleteLoading, setDeleteLoading] = useState(false);
  const [currentId, setCurrentId] = useState("");
  const [deletetId, setDeleteId] = useState("");
  // controll input=======================================================
  function controlledInput() {
    setTask(event.target.value);
  }
  //   add task=========================================================
  async function addTask() {
    setIsloading(true);
    const { error, data } = await supabase
      .from("tasks")
      .insert({ task: task, user_id: session.user.id })
      .select();
    if (error) {
      toast.error(error.message);
    } else {
      toast.success("Task add Successfully!");
      setTask("");
      setTasks((prevTasks) => [...prevTasks, data[0]]);
    }
    setIsloading(false);
  }
  // submit form=====================================================
  function submit() {
    event.preventDefault();
    if (currentId) {
      update();
    } else {
      addTask();
    }
  }
  // get all tasks========================================================
  async function getTasks() {
    setTaskLoading(true);
    const { error, data } = await supabase.from("tasks").select();
    if (error) {
      toast.error(error.message);
    } else {
      setTasks(data);
    }
    setTaskLoading(false);
  }
  useEffect(() => {
    const confirm = () => getTasks();
    confirm();
  }, []);
  // delete task============================================================
  async function DeleteTask(id) {
    setDeleteLoading(true);
    setDeleteId(id)
    const { error } = await supabase.from("tasks").delete().eq("id", id);

    if (error) {
      toast.error(error.message);
    } else {
      toast.success("Task deleted successfully!");
      setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
    }
    setDeleteLoading(false);
  }
  // left tasks to update===============================================
  function leftTask(task) {
    setTask(task.task);
    setCurrentId(task.id);
  }
  // update==========================
  async function update() {
    setIsloading(true);
    const { error } = await supabase
      .from("tasks")
      .update({ task: task })
      .eq("id", currentId)
      .select();
    if (error) {
      toast.error(error.message);
    } else {
      getTasks();
      setTask("");
      setCurrentId("");
    }
    setIsloading(false);
  }
  return (
    <>
      <main>
        <LogOut />
        <section className="flex justify-center items-center">
          <section className="bg-white rounded-lg shadow-xl p-8 w-full max-w-2xl">
            <h2 className="text-3xl font-bold text-gray-800 text-center mb-5 capitalize">
              My Tasks
            </h2>
            <section className="mb-6">
              <form onSubmit={submit} className="flex gap-2">
                <input
                  type="text"
                  value={task}
                  onChange={controlledInput}
                  placeholder="Add a new task..."
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
                <button
                  type="submit"
                  className="bg-indigo-600 capitalize cursor-pointer text-white px-6 py-2 rounded-md hover:bg-indigo-700 transition duration-200 font-medium"
                >
                  {isloading ? (
                    <ScaleLoader color="#fff" height={21} width={3} />
                  ) : currentId ? (
                    "edite"
                  ) : (
                    "add"
                  )}
                </button>
              </form>
            </section>
            <ul className="space-y-2">
              {taskLoading ? (
                <section className="flex justify-center items-center">
                  <BounceLoader color="#4F39F6" />
                </section>
              ) : (
                <>
                  {tasks.length < 1 ? (
                    <p className="capitalize text-center text-[#E7000B]">
                      no data to display
                    </p>
                  ) : (
                    tasks.map((task) => (
                      <Task
                        key={task.id}
                        deletetId={deletetId}
                        task={task}
                        DeleteTask={DeleteTask}
                        DeleteLoading={DeleteLoading}
                        leftTask={leftTask}
                      />
                    ))
                  )}
                </>
              )}
            </ul>
          </section>
        </section>
      </main>
    </>
  );
}
export default ToDo;
