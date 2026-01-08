import { z } from "zod";

export const APP_VERSION = "v5";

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
  "focustimer",
  "custom"
] as const;
export type WidgetType = typeof widgetTypes[number];

export const contextModes = ["morning", "afternoon", "evening", "night", "focus", "chill", "grind"] as const;
export type ContextMode = typeof contextModes[number];

export const widgetCategories = {
  productivity: ["notes", "tasks", "calendar", "focustimer"],
  utilities: ["clock", "weather", "motivation", "dailystats"],
  dev: ["applab", "system", "custom"],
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
  custom: true,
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

export const addonReviewSchema = z.object({
  id: z.string(),
  userId: z.string(),
  rating: z.number().min(1).max(5),
  comment: z.string().optional(),
  date: z.string(),
});

export type AddonReview = z.infer<typeof addonReviewSchema>;

export const addonSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  category: z.enum(["widgets", "themes", "tools", "games"]),
  icon: z.string(),
  installed: z.boolean(),
  locked: z.boolean().optional(),
  official: z.boolean().optional(),
  featured: z.boolean().optional(),
  rating: z.number().optional(),
  reviewCount: z.number().optional(),
  version: z.string().optional(),
  hasUpdate: z.boolean().optional(),
});

export type Addon = z.infer<typeof addonSchema>;

export const widgetFolderSchema = z.object({
  id: z.string(),
  name: z.string(),
  widgetIds: z.array(z.string()),
  collapsed: z.boolean().optional(),
});

export type WidgetFolder = z.infer<typeof widgetFolderSchema>;

export const customWidgetConfigSchema = z.object({
  title: z.string(),
  size: z.object({
    width: z.number(),
    height: z.number(),
  }),
  dataSource: z.string().optional(),
  refreshInterval: z.number().optional(),
  content: z.string().optional(),
});

export type CustomWidgetConfig = z.infer<typeof customWidgetConfigSchema>;

export const gameScoreSchema = z.object({
  gameId: z.string(),
  score: z.number(),
  date: z.string(),
});

export type GameScore = z.infer<typeof gameScoreSchema>;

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
  locked: z.boolean().optional(),
  folderId: z.string().optional(),
  isTemporary: z.boolean().optional(),
  presetId: z.string().optional(),
  customConfig: customWidgetConfigSchema.optional(),
});

export type Widget = z.infer<typeof widgetSchema>;

export const setupConditionSchema = z.object({
  type: z.enum(["time", "mode", "day"]),
  value: z.string(),
});

export type SetupCondition = z.infer<typeof setupConditionSchema>;

export const setupSchema = z.object({
  id: z.string(),
  name: z.string(),
  widgets: z.array(widgetSchema),
  preset: z.enum(["morning", "night", "focus", "custom"]).optional(),
  conditions: z.array(setupConditionSchema).optional(),
  autoLoad: z.boolean().optional(),
});

export type Setup = z.infer<typeof setupSchema>;

export const settingsSchema = z.object({
  animationsEnabled: z.boolean().optional(),
  glowIntensity: z.enum(["low", "medium", "high"]).optional(),
  profileName: z.string().optional(),
  dynamicAccent: z.boolean().optional(),
  microAnimations: z.boolean().optional(),
  focusBreakEnabled: z.boolean().optional(),
  focusBreakInterval: z.number().optional(),
  hapticFeedback: z.boolean().optional(),
  experimentalWidgets: z.boolean().optional(),
});

export type Settings = z.infer<typeof settingsSchema>;

export const contextStateSchema = z.object({
  currentMode: z.enum(contextModes).optional(),
  timeOfDay: z.enum(["morning", "afternoon", "evening", "night"]).optional(),
  lastActivity: z.string().optional(),
  focusModeActive: z.boolean().optional(),
  suggestedWidgets: z.array(z.string()).optional(),
});

export type ContextState = z.infer<typeof contextStateSchema>;

export const appStateSchema = z.object({
  version: z.string().optional(),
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
  widgetFolders: z.array(widgetFolderSchema).optional(),
  widgetPresets: z.array(widgetSchema).optional(),
  gameScores: z.array(gameScoreSchema).optional(),
  context: contextStateSchema.optional(),
  appLabProjects: z.array(z.object({
    id: z.string(),
    name: z.string(),
    content: appLabContentSchema,
    createdAt: z.string().optional(),
  })).optional(),
});

export type AppState = z.infer<typeof appStateSchema>;

export const defaultAppState: AppState = {
  version: APP_VERSION,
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
    dynamicAccent: true,
    microAnimations: true,
    focusBreakEnabled: true,
    focusBreakInterval: 25,
    hapticFeedback: true,
    experimentalWidgets: false,
  },
  focusTimeTotal: 0,
  notesWritten: 0,
  tasksCompleted: 0,
  widgetFolders: [],
  widgetPresets: [],
  gameScores: [],
  context: {
    currentMode: undefined,
    timeOfDay: undefined,
    focusModeActive: false,
  },
  appLabProjects: [],
};

export const defaultAddons: Addon[] = [
  { id: "spotify", name: "Spotify Widget", description: "Music streaming integration", category: "widgets", icon: "music", installed: false, locked: true, official: true, rating: 4.8, reviewCount: 234 },
  { id: "advanced-calendar", name: "Advanced Calendar", description: "Full calendar with events", category: "widgets", icon: "calendar", installed: false, locked: true, official: true, rating: 4.5, reviewCount: 156 },
  { id: "habit-tracker", name: "Habit Tracker", description: "Track your daily habits", category: "widgets", icon: "target", installed: false, official: true, featured: true, rating: 4.9, reviewCount: 892, version: "1.2.0" },
  { id: "custom-themes", name: "Custom Themes Pack", description: "10 additional theme presets", category: "themes", icon: "palette", installed: false, official: false, rating: 4.2, reviewCount: 67, version: "1.0.0" },
  { id: "extra-games", name: "Extra MiniGames", description: "5 more fun games", category: "games", icon: "gamepad", installed: false, official: false, rating: 4.6, reviewCount: 423, version: "2.1.0" },
  { id: "pomodoro-pro", name: "Pomodoro Pro", description: "Advanced timer with stats", category: "tools", icon: "timer", installed: false, official: true, rating: 4.7, reviewCount: 312, version: "1.5.0" },
  { id: "ai-assistant", name: "AI Assistant", description: "Smart productivity helper", category: "tools", icon: "brain", installed: false, locked: true, official: true, featured: true, rating: 5.0, reviewCount: 0 },
  { id: "retro-theme", name: "Retro Neon Pack", description: "80s inspired color themes", category: "themes", icon: "sparkles", installed: false, official: false, rating: 4.4, reviewCount: 89, version: "1.0.0" },
];
