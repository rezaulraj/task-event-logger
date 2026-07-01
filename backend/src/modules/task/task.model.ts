import mongoose, { Schema } from "mongoose";
import { taskStatus } from "./task.constant";
import { ITask } from "./task.interface";

const taskSchema = new Schema<ITask>(
  {
    title: {
      type: String,
      required: [true, "Task title is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Task description is required"],
      trim: true,
    },
    status: {
      type: String,
      enum: taskStatus,
      default: "To Do",
    },
  },
  {
    timestamps: true,
  },
);

export const Task = mongoose.model<ITask>("Task", taskSchema);
