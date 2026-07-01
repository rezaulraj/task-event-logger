import { Router } from "express";
import { ActivityLogRoutes } from "../modules/activityLog/activityLog.route";
import { TaskRoutes } from "../modules/task/task.route";

const router = Router();

router.use("/tasks", TaskRoutes);
router.use("/activity-logs", ActivityLogRoutes);

export default router;
