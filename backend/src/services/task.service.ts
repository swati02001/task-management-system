import prisma from "../lib/prisma";

export const createTask = async (
  title: string,
  description: string,
  userId: number
) => {
  return prisma.task.create({
    data: {
      title,
      description,
      userId
    }
  });
};

export const getTasks = async (
  userId: number,
  page: number,
  limit: number,
  status?: string,
  search?: string
) => {
  const where: any = { userId };

  if (status) {
    where.status = status;
  }

  if (search) {
    where.title = {
      contains: search
    };
  }

  const tasks = await prisma.task.findMany({
    where,
    skip: (page - 1) * limit,
    take: limit,
    orderBy: {
      createdAt: "desc"
    }
  });

  const total = await prisma.task.count({ where });

  return {
    tasks,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit)
  };
};

export const getTaskById = async (id: number, userId: number) => {
  const task = await prisma.task.findFirst({
    where: { id, userId }
  });

  if (!task) {
    throw { status: 404, message: "Task not found" };
  }

  return task;
};

export const updateTask = async (
  id: number,
  userId: number,
  data: {
    title?: string;
    description?: string;
    status?: string;
  }
) => {
  await getTaskById(id, userId);

  return prisma.task.update({
    where: { id },
    data
  });
};

export const deleteTask = async (id: number, userId: number) => {
  await getTaskById(id, userId);

  return prisma.task.delete({
    where: { id }
  });
};

export const toggleTaskStatus = async (id: number, userId: number) => {
  const task = await getTaskById(id, userId);

  const newStatus = task.status === "completed" ? "pending" : "completed";

  return prisma.task.update({
    where: { id },
    data: { status: newStatus }
  });
};