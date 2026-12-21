import { CheckCircle, Clock, Rocket } from 'lucide-react'
import type { SideProject } from '@/data/projects'

// One label and colour per side-project status (rendered on /lab).
export const statusConfig: Record<SideProject['status'], { label: string; icon: typeof Clock; color: string }> = {
  in_progress: { label: 'In Progress', icon: Rocket, color: 'border border-gray-300 text-gray-700 dark:border-gray-700 dark:text-gray-300' },
  planned: { label: 'Planned', icon: Clock, color: 'border border-gray-300 text-gray-700 dark:border-gray-700 dark:text-gray-300' },
  completed: { label: 'Completed', icon: CheckCircle, color: 'border border-gray-300 text-gray-700 dark:border-gray-700 dark:text-gray-300' },
  code_complete: { label: 'Code-complete, not yet run on a GPU', icon: Clock, color: 'border border-gray-300 text-gray-700 dark:border-gray-700 dark:text-gray-300' },
  archived: { label: 'Archived learning project', icon: Clock, color: 'border border-gray-300 text-gray-700 dark:border-gray-700 dark:text-gray-300' },
}
