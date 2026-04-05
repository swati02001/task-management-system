"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/api";
import toast from "react-hot-toast";
import type { Task } from "@/types/task";

export default function DashboardPage() {
  const router = useRouter();

  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [editingTaskId, setEditingTaskId] = useState<number | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");

  const fetchTasks = async () => {
    try {
      const res = await api.get("/tasks", {
        params: {
          page,
          limit: 5,
          search,
          status
        }
      });

      setTasks(res.data.tasks);
      setTotalPages(res.data.totalPages || 1);
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Failed to load tasks");
    }
  };

  const handleCreateTask = async () => {
    if (!title) {
      toast.error("Title is required");
      return;
    }

    try {
      await api.post("/tasks", {
        title,
        description
      });

      setTitle("");
      setDescription("");
      toast.success("Task created successfully");
      fetchTasks();
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Failed to create task");
    }
  };

  const handleDeleteTask = async (id: number) => {
    try {
      await api.delete(`/tasks/${id}`);
      toast.success("Task deleted");
      fetchTasks();
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Failed to delete task");
    }
  };

  const handleToggleTask = async (id: number) => {
    try {
      await api.patch(`/tasks/${id}/toggle`);
      toast.success("Task status updated");
      fetchTasks();
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Failed to update task");
    }
  };

  const startEdit = (task: Task) => {
    setEditingTaskId(task.id);
    setEditTitle(task.title);
    setEditDescription(task.description || "");
  };

  const handleUpdateTask = async () => {
    if (!editingTaskId) return;

    try {
      await api.patch(`/tasks/${editingTaskId}`, {
        title: editTitle,
        description: editDescription
      });

      toast.success("Task updated");
      setEditingTaskId(null);
      setEditTitle("");
      setEditDescription("");
      fetchTasks();
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Failed to update task");
    }
  };

  const handleLogout = async () => {
    try {
      await api.post("/auth/logout");
    } catch {}

    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    router.push("/login");
  };

  useEffect(() => {
    const token = localStorage.getItem("accessToken");

    if (!token) {
      router.push("/login");
      return;
    }

    fetchTasks();
  }, [page, search, status]);

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-6 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <h1 className="text-3xl font-bold">Task Dashboard</h1>
          <button
            onClick={handleLogout}
            className="rounded bg-red-600 px-4 py-2 text-white"
          >
            Logout
          </button>
        </div>

        <div className="mb-6 rounded-xl bg-white p-5 shadow">
          <h2 className="mb-4 text-xl font-semibold">Add New Task</h2>

          <input
            type="text"
            placeholder="Task title"
            className="mb-3 w-full rounded border p-3"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            placeholder="Task description"
            className="mb-3 w-full rounded border p-3"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <button
            onClick={handleCreateTask}
            className="rounded bg-black px-5 py-2 text-white"
          >
            Add Task
          </button>
        </div>

        <div className="mb-6 grid gap-3 md:grid-cols-2">
          <input
            type="text"
            placeholder="Search by title"
            className="rounded border bg-white p-3"
            value={search}
            onChange={(e) => {
              setPage(1);
              setSearch(e.target.value);
            }}
          />

          <select
            className="rounded border bg-white p-3"
            value={status}
            onChange={(e) => {
              setPage(1);
              setStatus(e.target.value);
            }}
          >
            <option value="">All Tasks</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        <div className="space-y-4">
          {tasks.length === 0 ? (
            <div className="rounded-xl bg-white p-6 text-center shadow">
              No tasks found
            </div>
          ) : (
            tasks.map((task) => (
              <div key={task.id} className="rounded-xl bg-white p-5 shadow">
                {editingTaskId === task.id ? (
                  <div>
                    <input
                      type="text"
                      className="mb-3 w-full rounded border p-3"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                    />

                    <textarea
                      className="mb-3 w-full rounded border p-3"
                      value={editDescription}
                      onChange={(e) => setEditDescription(e.target.value)}
                    />

                    <div className="flex gap-2">
                      <button
                        onClick={handleUpdateTask}
                        className="rounded bg-green-600 px-4 py-2 text-white"
                      >
                        Save
                      </button>
                      <button
                        onClick={() => setEditingTaskId(null)}
                        className="rounded bg-gray-500 px-4 py-2 text-white"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                      <div>
                        <h3 className="text-xl font-semibold">{task.title}</h3>
                        <p className="mt-1 text-gray-600">
                          {task.description || "No description"}
                        </p>
                        <p className="mt-2 text-sm">
                          Status:{" "}
                          <span
                            className={`font-medium ${
                              task.status === "completed"
                                ? "text-green-600"
                                : "text-yellow-600"
                            }`}
                          >
                            {task.status}
                          </span>
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        <button
                          onClick={() => handleToggleTask(task.id)}
                          className="rounded bg-blue-600 px-4 py-2 text-white"
                        >
                          Toggle
                        </button>
                        <button
                          onClick={() => startEdit(task)}
                          className="rounded bg-green-600 px-4 py-2 text-white"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteTask(task.id)}
                          className="rounded bg-red-600 px-4 py-2 text-white"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
        </div>

        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            disabled={page === 1}
            onClick={() => setPage((prev) => prev - 1)}
            className="rounded bg-gray-300 px-4 py-2 disabled:opacity-50"
          >
            Previous
          </button>

          <span className="font-medium">
            Page {page} of {totalPages}
          </span>

          <button
            disabled={page === totalPages}
            onClick={() => setPage((prev) => prev + 1)}
            className="rounded bg-gray-300 px-4 py-2 disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}