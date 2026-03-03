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
  Folder,
  File as FileIcon,
  StickyNote,
  UserPlus,
  FolderPlus,
  FilePlus,
  HelpCircle,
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
  google: (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} viewBox="0 0 24 24" fill="currentColor">
      <path
        d="M21.35,11.1H12.18V13.83H18.69C18.36,17.64 15.19,19.27 12.19,19.27C8.36,19.27 5,16.25 5,12C5,7.9 8.2,4.73 12.19,4.73C14.76,4.73 16.04,5.66 17.15,6.66L19,4.89C17.22,3.24 14.65,2 12.19,2C6.42,2 2.03,6.8 2.03,12C2.03,17.05 6.16,22 12.19,22C17.6,22 21.54,18.33 21.54,12.81C21.54,12.09 21.47,11.6 21.35,11.1Z"
      />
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
  folder: Folder,
  file: FileIcon,
  note: StickyNote,
  addMember: UserPlus,
  addFolder: FolderPlus,
  addFile: FilePlus,
  helpCircle: HelpCircle,
};
