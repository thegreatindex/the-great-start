interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export function SectionHeader({ eyebrow, title, description, action }: SectionHeaderProps) {
  return (
    <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {eyebrow ? <p className="text-xs font-semibold uppercase tracking-[0.32em] text-ember-300/80">{eyebrow}</p> : null}
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-bone">{title}</h2>
        {description ? <p className="mt-1 max-w-2xl text-sm text-bone/50">{description}</p> : null}
      </div>
      {action ? <div>{action}</div> : null}
    </div>
  );
}
