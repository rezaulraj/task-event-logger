import mongoose, { Schema } from "mongoose";
import { taskStatus } from "../task/task.constant";
import { IActivityLog } from "./activityLog.interface";

const activityLogSchema = new Schema<IActivityLog>(
  {
    taskId: {
      type: Schema.Types.ObjectId,
      ref: "Task",
      required: true,
    },
    activity: {
      type: String,
      required: true,
      trim: true,
    },
    previousStatus: {
      type: String,
      enum: taskStatus,
      required: true,
    },
    newStatus: {
      type: String,
      enum: taskStatus,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export const ActivityLog = mongoose.model<IActivityLog>(
  "ActivityLog",
  activityLogSchema
);