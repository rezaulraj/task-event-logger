import request from "supertest";
import app from "../../app";
import { clearTestDB, closeTestDB, connectTestDB } from "../../tests/setup";
import { ActivityLog } from "../activityLog/activityLog.model";
import { Task } from "./task.model";

beforeAll(async () => {
  await connectTestDB();
});

afterEach(async () => {
  await clearTestDB();
});

afterAll(async () => {
  await closeTestDB();
});

describe("Task Module", () => {
  it("should create a task", async () => {
    const res = await request(app).post("/api/tasks").send({
      title: "Design UI",
      description: "Create task card UI",
    });

    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.title).toBe("Design UI");
    expect(res.body.data.status).toBe("To Do");
  });

  it("should get all tasks", async () => {
    await Task.create({
      title: "Build API",
      description: "Create Express backend",
    });

    const res = await request(app).get("/api/tasks");

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.length).toBe(1);
  });

  it("should get single task", async () => {
    const task = await Task.create({
      title: "Single Task",
      description: "Testing single task",
    });

    const res = await request(app).get(`/api/tasks/${task._id}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.data.title).toBe("Single Task");
  });

  it("should toggle task status and create activity log", async () => {
    const task = await Task.create({
      title: "Toggle Task",
      description: "Testing toggle status",
    });

    const res = await request(app).patch(
      `/api/tasks/${task._id}/toggle-status`,
    );

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.status).toBe("In Progress");

    const logs = await ActivityLog.find();

    expect(logs.length).toBe(1);
    expect(logs[0].previousStatus).toBe("To Do");
    expect(logs[0].newStatus).toBe("In Progress");
  });

  it("should delete a task", async () => {
    const task = await Task.create({
      title: "Delete Task",
      description: "Testing delete task",
    });

    const res = await request(app).delete(`/api/tasks/${task._id}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);

    const deletedTask = await Task.findById(task._id);

    expect(deletedTask).toBeNull();
  });
});
