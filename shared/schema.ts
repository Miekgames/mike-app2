import { z } from "zod";

export const widgetTypes = ["notes", "applab", "calendar", "minigames"] as const;
export type WidgetType = typeof widgetTypes[number];

export const widgetCategories = {
  productivity: ["notes", "calendar"],
  dev: ["applab"],
  fun: ["minigames"],
} as const;

export const enabledWidgets: Record<WidgetType, boolean> = {
  notes: true,
  applab: true,
  calendar: false,
  minigames: true,
};

export const themes = ["neon-blue", "violet", "emerald", "crimson"] as const;
export type Theme = typeof themes[number];

export const themeHues: Record<Theme, number> = {
  "neon-blue": 210,
  "violet": 270,
  "emerald": 160,
  "crimson": 350,
};

export const appLabContentSchema = z.object({
  html: z.string().optional(),
  css: z.string().optional(),
  js: z.string().optional(),
});

export type AppLabContent = z.infer<typeof appLabContentSchema>;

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
  sticky: z.boolean().optional(),
  appLabContent: appLabContentSchema.optional(),
});

export type Widget = z.infer<typeof widgetSchema>;

export const setupSchema = z.object({
  id: z.string(),
  name: z.string(),
  widgets: z.array(widgetSchema),
});

export type Setup = z.infer<typeof setupSchema>;

export const appStateSchema = z.object({
  widgets: z.array(widgetSchema),
  theme: z.enum(themes),
  accentHue: z.number().optional(),
  setups: z.array(setupSchema).optional(),
  activeSetupId: z.string().optional(),
});

export type AppState = z.infer<typeof appStateSchema>;

export const defaultAppState: AppState = {
  widgets: [],
  theme: "neon-blue",
  accentHue: 210,
  setups: [],
  activeSetupId: undefined,
};
