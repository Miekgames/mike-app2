import { z } from "zod";

export const widgetTypes = [
  "notes", 
  "applab", 
  "calendar", 
  "minigames",
  "clock",
  "weather",
  "motivation",
  "tasks",
  "music",
  "system",
  "news",
  "dailystats",
  "workout",
  "focustimer"
] as const;
export type WidgetType = typeof widgetTypes[number];

export const widgetCategories = {
  productivity: ["notes", "tasks", "calendar", "focustimer"],
  utilities: ["clock", "weather", "motivation", "dailystats"],
  dev: ["applab", "system"],
  fun: ["minigames", "music"],
  lifestyle: ["news", "workout"],
} as const;

export const enabledWidgets: Record<WidgetType, boolean> = {
  notes: true,
  applab: true,
  calendar: false,
  minigames: true,
  clock: true,
  weather: true,
  motivation: true,
  tasks: true,
  music: true,
  system: true,
  news: true,
  dailystats: true,
  workout: true,
  focustimer: true,
};

export const themes = ["neon-blue", "violet", "emerald", "crimson", "amber", "rose"] as const;
export type Theme = typeof themes[number];

export const themeHues: Record<Theme, number> = {
  "neon-blue": 210,
  "violet": 270,
  "emerald": 160,
  "crimson": 350,
  "amber": 45,
  "rose": 330,
};

export const appLabContentSchema = z.object({
  html: z.string().optional(),
  css: z.string().optional(),
  js: z.string().optional(),
});

export type AppLabContent = z.infer<typeof appLabContentSchema>;

export const taskItemSchema = z.object({
  id: z.string(),
  text: z.string(),
  completed: z.boolean(),
});

export type TaskItem = z.infer<typeof taskItemSchema>;

export const addonSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  category: z.enum(["widgets", "themes", "tools", "games"]),
  icon: z.string(),
  installed: z.boolean(),
  locked: z.boolean().optional(),
});

export type Addon = z.infer<typeof addonSchema>;

export const widgetSchema = z.object({
  id: z.string(),
  type: z.enum(widgetTypes),
  x: z.number(),
  y: z.number(),
  width: z.number(),
  height: z.number(),
  pinned: z.boolean(),
  minimized: z.boolean().optional(),
  fullscreen: z.boolean().optional(),
  content: z.string().optional(),
  title: z.string().optional(),
  sticky: z.boolean().optional(),
  appLabContent: appLabContentSchema.optional(),
  tasks: z.array(taskItemSchema).optional(),
  clockMode: z.enum(["digital", "analog"]).optional(),
  timezone: z.string().optional(),
});

export type Widget = z.infer<typeof widgetSchema>;

export const setupSchema = z.object({
  id: z.string(),
  name: z.string(),
  widgets: z.array(widgetSchema),
  preset: z.enum(["morning", "night", "focus", "custom"]).optional(),
});

export type Setup = z.infer<typeof setupSchema>;

export const settingsSchema = z.object({
  animationsEnabled: z.boolean().optional(),
  glowIntensity: z.enum(["low", "medium", "high"]).optional(),
  profileName: z.string().optional(),
});

export type Settings = z.infer<typeof settingsSchema>;

export const appStateSchema = z.object({
  widgets: z.array(widgetSchema),
  theme: z.enum(themes),
  accentHue: z.number().optional(),
  setups: z.array(setupSchema).optional(),
  activeSetupId: z.string().optional(),
  soundEnabled: z.boolean().optional(),
  streak: z.number().optional(),
  lastActiveDate: z.string().optional(),
  installedAddons: z.array(z.string()).optional(),
  settings: settingsSchema.optional(),
  focusTimeTotal: z.number().optional(),
  notesWritten: z.number().optional(),
  tasksCompleted: z.number().optional(),
});

export type AppState = z.infer<typeof appStateSchema>;

export const defaultAppState: AppState = {
  widgets: [],
  theme: "neon-blue",
  accentHue: 210,
  setups: [],
  activeSetupId: undefined,
  soundEnabled: true,
  streak: 0,
  lastActiveDate: undefined,
  installedAddons: [],
  settings: {
    animationsEnabled: true,
    glowIntensity: "medium",
    profileName: "Mike",
  },
  focusTimeTotal: 0,
  notesWritten: 0,
  tasksCompleted: 0,
};

export const defaultAddons: Addon[] = [
  { id: "spotify", name: "Spotify Widget", description: "Music streaming integration", category: "widgets", icon: "music", installed: false, locked: true },
  { id: "advanced-calendar", name: "Advanced Calendar", description: "Full calendar with events", category: "widgets", icon: "calendar", installed: false, locked: true },
  { id: "habit-tracker", name: "Habit Tracker", description: "Track your daily habits", category: "widgets", icon: "target", installed: false },
  { id: "custom-themes", name: "Custom Themes Pack", description: "10 additional theme presets", category: "themes", icon: "palette", installed: false },
  { id: "extra-games", name: "Extra MiniGames", description: "5 more fun games", category: "games", icon: "gamepad", installed: false },
  { id: "pomodoro-pro", name: "Pomodoro Pro", description: "Advanced timer with stats", category: "tools", icon: "timer", installed: false },
];
