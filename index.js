const express = require("express");
const { PrismaClient } = require("@prisma/client");

const app = express();
const prisma = new PrismaClient();

app.use(express.json());

/* GET all tasks */
app.get("/tasks", async (req, res) => {
  const tasks = await prisma.task.findMany();
  res.json(tasks);
});

/* CREATE task */
app.post("/tasks", async (req, res) => {
  const task = await prisma.task.create({
    data: {
      title: req.body.title,
    },
  });

  res.status(201).json(task);
});

/* UPDATE task */
app.put("/tasks/:id", async (req, res) => {
  const task = await prisma.task.update({
    where: { id: Number(req.params.id) },
    data: { completed: req.body.completed },
  });

  res.json(task);
});

/* DELETE task */
app.delete("/tasks/:id", async (req, res) => {
  try {
    const task = await prisma.task.delete({
      where: { id: Number(req.params.id) },
    });

    res.json(task);
  } catch (err) {
    res.status(404).json({
      error: "Task not found",
    });
  }
});