import { z } from "zod";

export const widgetTypes = ["notes", "applab", "calendar", "minigames"] as const;
export type WidgetType = typeof widgetTypes[number];

export const themes = ["blue", "purple", "green", "red"] as const;
export type Theme = typeof themes[number];

export const widgetSchema = z.object({
  id: z.string(),
  type: z.enum(widgetTypes),
  x: z.number(),
  y: z.number(),
  width: z.number(),
  height: z.number(),
  pinned: z.boolean(),
  content: z.string().optional(),
  title: z.string().optional(),
});

export type Widget = z.infer<typeof widgetSchema>;

export const appStateSchema = z.object({
  widgets: z.array(widgetSchema),
  theme: z.enum(themes),
});

export type AppState = z.infer<typeof appStateSchema>;

export const defaultAppState: AppState = {
  widgets: [],
  theme: "blue",
};
