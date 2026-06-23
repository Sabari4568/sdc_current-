/**
 * Central icon resolver — maps string keys to lucide-react icons.
 * Usage: <DynIcon name="rocket" size={24} color="#fff" />
 */
import {
  Rocket, Users, Lightbulb, Trophy, Globe, TrendingUp, Wrench, Layers,
  Monitor, GitBranch, Zap, Palette, GitPullRequest, Cpu,
  Target, Eye, Compass, ListChecks, Code2, BookOpen,
  CheckCircle2, Mail, Phone, MapPin, Send, ExternalLink,
  ChevronRight, Calendar, Star, Sparkles, Binary, ServerCrash,
  Network, BrainCircuit, ShieldCheck, GraduationCap, Megaphone, Users2,
  FolderOpen, Brackets,
} from 'lucide-react';

const iconMap = {
  // WhySDC
  'rocket': Rocket,
  'users': Users,
  'lightbulb': Lightbulb,
  'trophy': Trophy,
  'globe': Globe,
  'trending-up': TrendingUp,
  'wrench': Wrench,
  'layers': Layers,
  // Events
  'monitor': Monitor,
  'git-branch': GitBranch,
  'zap': Zap,
  'palette': Palette,
  'git-pull-request': GitPullRequest,
  'cpu': Cpu,
  // About
  'target': Target,
  'eye': Eye,
  'compass': Compass,
  'list-checks': ListChecks,
  // General
  'code': Code2,
  'book': BookOpen,
  'check': CheckCircle2,
  'mail': Mail,
  'phone': Phone,
  'map': MapPin,
  'send': Send,
  'external': ExternalLink,
  'chevron-right': ChevronRight,
  'calendar': Calendar,
  'star': Star,
  'sparkles': Sparkles,
  'binary': Binary,
  'network': Network,
  'brain': BrainCircuit,
  'shield': ShieldCheck,
  'graduation': GraduationCap,
  'megaphone': Megaphone,
  'team': Users2,
  'folder': FolderOpen,
  'brackets': Brackets,
};

export default function DynIcon({ name, size = 20, color = 'currentColor', className = '', strokeWidth = 1.8 }) {
  const Icon = iconMap[name];
  if (!Icon) return null;
  return <Icon size={size} color={color} className={className} strokeWidth={strokeWidth} />;
}
