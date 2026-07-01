import dotenv from "dotenv";
dotenv.config();

import connectDB from "./config/db";
import { ActivityLog } from "./modules/activityLog/activityLog.model";
import { Task } from "./modules/task/task.model";

const seedTasks = [
  {
    title: "Design UI",
    description: "Create clean task card and activity feed layout",
    status: "To Do",
  },
  {
    title: "Build Backend API",
    description: "Create Express routes for tasks and activity logs",
    status: "In Progress",
  },
  {
    title: "Connect Frontend",
    description: "Use Axios to connect React with backend APIs",
    status: "Done",
  },
];

const seedDatabase = async () => {
  try {
    await connectDB();

    await Task.deleteMany();
    await ActivityLog.deleteMany();

    await Task.insertMany(seedTasks);

    console.log("Demo tasks seeded successfully");

    process.exit(0);
  } catch (error) {
    console.error("Seed failed:", error);
    process.exit(1);
  }
};

seedDatabase();
