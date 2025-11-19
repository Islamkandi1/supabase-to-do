import React from "react";
import { ScaleLoader } from "react-spinners";

const Task = ({ task, DeleteTask, DeleteLoading ,leftTask,deletetId}) => {
  return (
    <>
      <li className="flex justify-between items-center">
        <p>{task.task}</p>
        <section className="flex gap-4 items-center">
          <button
            type="button"
            onClick={() => DeleteTask(task.id)}
            className="cursor-pointer hover:bg-red-400 transition-all duration-300 bg-red-500 px-4 py-1 rounded-[10px] text-white capitalize"
          >
            {DeleteLoading && deletetId == task.id ? (
              <ScaleLoader color="#fff" height={21} width={3} />
            ) : (
              "delete"
            )}
          </button>
          <button
            type="button"
            onClick={()=>leftTask(task)}
            className="cursor-pointer hover:bg-[#62afef] transition-all duration-300 bg-[#2196F3] px-4 py-1 rounded-[10px] text-white capitalize"
          >
            update
          </button>
        </section>
      </li>
    </>
  );
};

export default Task;
