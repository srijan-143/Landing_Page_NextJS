export interface Course {
  id: string
  title: string
  progress: number       // 0–100
  icon_name: string      // e.g. "BookOpen", "Code2", "Layers", "Server"
  created_at: string
}

export interface NavItem {
  id: string
  label: string
  icon_name: string
}

export interface ActivityMetric {
  day: string
  hours: number
}
