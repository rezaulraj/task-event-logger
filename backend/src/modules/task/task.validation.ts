import { z } from "zod";

const createTaskValidationSchema = z.object({
  body: z.object({
    title: z.string().trim().min(1, "Task title is required"),

    description: z.string().trim().min(1, "Task description is required"),
  }),
});

export const TaskValidations = {
  createTaskValidationSchema,
};
