import { Router } from "express";
import { ActivityLogControllers } from "./activityLog.controller";

const router = Router();

router.get("/", ActivityLogControllers.getAllActivityLogs);

export const ActivityLogRoutes = router;