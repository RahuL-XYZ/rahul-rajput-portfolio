import React from 'react';
import {
  Smartphone,
  Code2,
  Layers,
  Flame,
  Globe,
  Wifi,
  CreditCard,
  Receipt,
  ShoppingBag,
  GitBranch,
  Terminal,
  Cpu,
  Braces,
  Database,
  Server,
  Workflow,
  Box,
  Compass,
} from 'lucide-react';
import FlutterLogo from '../common/FlutterLogo';

const SKILLS_GRID = [
  { name: 'Flutter', color: '#02569B', icon: 'flutter' },
  { name: 'Dart', color: '#0175C2', Icon: Code2 },
  { name: 'Riverpod', color: '#38BDF8', Icon: Layers },
  { name: 'Provider', color: '#60A5FA', Icon: Box },
  { name: 'GetX', color: '#A855F7', Icon: Workflow },
  { name: 'Firebase', color: '#FFCA28', Icon: Flame },
  { name: 'REST APIs', color: '#10B981', Icon: Globe },
  { name: 'Dio', color: '#14B8A6', Icon: Compass },
  { name: 'WebSockets', color: '#06B6D4', Icon: Wifi },
  { name: 'Stripe', color: '#635BFF', Icon: CreditCard },
  { name: 'RevenueCat', color: '#F25C54', Icon: Receipt },
  { name: 'In-App Purchases', color: '#34D399', Icon: ShoppingBag },
  { name: 'React', color: '#61DAFB', Icon: Cpu },
  { name: 'JavaScript', color: '#F7DF1E', Icon: Braces },
  { name: 'Python', color: '#3776AB', Icon: Terminal },
  { name: 'Django / FastAPI', color: '#092E20', Icon: Server },
  { name: 'SQLite / Hive', color: '#F59E0B', Icon: Database },
  { name: 'Git & GitHub', color: '#F05032', Icon: GitBranch },
];

export default function EditorialSkills() {
  return (
    <section className="ed-section awrs-skills-sec" id="skills">
      <div className="awrs-section-header reveal-ready">
        <h2 className="awrs-section-title">Skills</h2>
        <div className="awrs-section-bar" aria-hidden="true" />
      </div>

      <div className="awrs-skills-grid reveal-ready reveal-delay-1">
        {SKILLS_GRID.map(({ name, color, icon, Icon }) => (
          <div
            key={name}
            className="skill-item"
            style={{ '--skill-color': color }}
          >
            <div className="skill-icon" style={{ color }}>
              {icon === 'flutter' ? (
                <FlutterLogo size={28} />
              ) : (
                <Icon size={28} strokeWidth={1.75} />
              )}
            </div>
            <span className="skill-name">{name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
