import {
  LayoutDashboard,
  ClipboardList,
  FileText,
  Bot,
  Settings,
  ChevronRight,
  ChevronLeft,
  Lightbulb,
  BookOpen,
  Users,
  BarChart,
  PlusCircle,
  AlertCircle,
  Clock,
  CheckCircle2,
  XCircle,
  Menu,
  Mail,
} from 'lucide-react';

export const Icons = {
  logo: (props: React.SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="M12 10.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" />
      <path d="M12 12.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z" />
    </svg>
  ),
  dashboard: LayoutDashboard,
  practice: ClipboardList,
  exam: FileText,
  assistant: Bot,
  settings: Settings,
  right: ChevronRight,
  left: ChevronLeft,
  lightbulb: Lightbulb,
  book: BookOpen,
  users: Users,
  chart: BarChart,
  add: PlusCircle,
  warning: AlertCircle,
  clock: Clock,
  checkCircle: CheckCircle2,
  xCircle: XCircle,
  menu: Menu,
  mail: Mail,
};
