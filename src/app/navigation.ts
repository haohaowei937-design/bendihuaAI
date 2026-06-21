import {
  Archive,
  BookOpenText,
  Building2,
  ClipboardCheck,
  FileText,
  Home,
  Image,
  LayoutTemplate,
  Lightbulb,
  Settings2,
  Sparkles,
  Store,
  Users
} from "lucide-react";

export const merchantNavigation = [
  { label: "首页", path: "/", icon: Home },
  { label: "今天发什么", path: "/today", icon: Lightbulb },
  { label: "生成内容", path: "/content", icon: FileText },
  { label: "图片变好看", path: "/images", icon: Image },
  { label: "同行灵感", path: "/inspiration", icon: BookOpenText },
  { label: "我的素材", path: "/assets", icon: Archive },
  { label: "店铺资料", path: "/profile", icon: Store }
];

export const adminNavigation = [
  { label: "后台总览", path: "/admin", icon: Building2 },
  { label: "提示词管理", path: "/admin/prompts", icon: Sparkles },
  { label: "图片模板", path: "/admin/templates", icon: LayoutTemplate },
  { label: "同行案例", path: "/admin/cases", icon: ClipboardCheck },
  { label: "投稿审核", path: "/admin/submissions", icon: Users },
  { label: "系统设置", path: "/admin", icon: Settings2 }
];
