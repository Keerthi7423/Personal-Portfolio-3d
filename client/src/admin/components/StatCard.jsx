import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const accentStyles = {
  emerald: 'text-emerald bg-emerald/10 border-emerald/30',
  gold: 'text-gold bg-gold/10 border-gold/30',
  silver: 'text-silver bg-steel border-border/60',
};

const StatCard = ({
  title,
  value,
  subtitle,
  icon: Icon,
  accent = 'emerald',
  to,
}) => {
  const cardContent = (
    <div className="bg-bg-card border border-border/60 rounded-xl p-5 hover:border-border transition-colors h-full flex flex-col justify-between">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-text-secondary">
            {title}
          </p>
          <p className="font-heading text-3xl font-bold text-text-primary mt-2">
            {value}
          </p>
        </div>

        <div
          className={`w-10 h-10 rounded-lg border flex items-center justify-center shrink-0 ${
            accentStyles[accent] || accentStyles.emerald
          }`}
        >
          {Icon && <Icon className="w-5 h-5" aria-hidden="true" />}
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-border/40 flex items-center justify-between text-xs text-text-secondary">
        <span>{subtitle}</span>
        {to && (
          <ArrowUpRight
            className="w-4 h-4 text-text-secondary group-hover:text-emerald transition-colors"
            aria-hidden="true"
          />
        )}
      </div>
    </div>
  );

  if (to) {
    return (
      <Link to={to} className="group block h-full">
        {cardContent}
      </Link>
    );
  }

  return cardContent;
};

export default StatCard;