import { Home } from "lucide-react";

export default function PageHeader({ eyebrow, title, description, action }) {
  return (
    <div className="page-header">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h1 className="font-bold" style={{ fontSize: 'var(--text-2xl)', color: 'hsl(var(--color-text-primary))', margin:'5px 0 0' }}> {title}</h1>
        <p style={{ fontSize: 'var(--text-sm)' }}>{description}</p>

      </div>
      {action && <div className="header-action">{action}</div>}
    </div>
  )
}
