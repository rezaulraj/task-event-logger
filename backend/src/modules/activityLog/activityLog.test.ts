import request from "supertest";
import app from "../../app";
import { clearTestDB, closeTestDB, connectTestDB } from "../../tests/setup";
import { ActivityLog } from "./activityLog.model";
import { Task } from "../task/task.model";

beforeAll(async () => {
  await connectTestDB();
});

afterEach(async () => {
  await clearTestDB();
});

afterAll(async () => {
  await closeTestDB();
});

describe("Activity Log Module", () => {
  it("should get all activity logs latest first", async () => {
    const task = await Task.create({
      title: "Log Task",
      description: "Testing activity logs",
    });

    await ActivityLog.create({
      taskId: task._id,
      activity: "Task shifted from To Do to In Progress",
      previousStatus: "To Do",
      newStatus: "In Progress",
    });

    const res = await request(app).get("/api/activity-logs");

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.length).toBe(1);
    expect(res.body.data[0].activity).toContain("Task shifted");
  });
});
