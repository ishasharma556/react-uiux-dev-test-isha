export default function StatCard({
  label,
  value,
  trend,
  icon: Icon,
  iconBg,
  iconColor,
  trendLabel
}) {
  return (
    <div
      className="flex items-center gap-3 overflow-hidden relative transition-all border"
      style={{
        backgroundColor: 'hsl(var(--color-bg-card))',
        borderRadius: 'var(--radius-lg)',
        padding: '15px 16px',
        maxHeight: '90px',
        borderColor: 'hsl(var(--color-border-default) / 0.9)',
        cursor: 'pointer'
      }}
    >
      <div
        className="flex items-center justify-center shrink-0"
        style={{
          width: '50px',
          height: '50px',
          borderRadius: 'var(--radius-sm)',
          backgroundColor: iconBg
        }}
      >
        <Icon
          size={22}
          style={{
            color: iconColor
          }}
        />
      </div>

      <div className="flex flex-col min-w-0 overflow-hidden">
        <div className="flex items-center gap-2 whitespace-nowrap overflow-hidden">
          <span
            className="font-bold shrink-0 mb-1"
            style={{
              fontSize: '20px',
              color: 'hsl(var(--color-text-primary))',
              lineHeight: 1.1
            }}
          >
            {value}
          </span>

          <span
            className="inline-flex items-center font-semibold whitespace-nowrap truncate"
            style={{
              fontSize: '12px',
              color:
                trend > 0
                  ? 'hsl(var(--color-success))'
                  : 'hsl(var(--color-danger))',
              letterSpacing: '0.01em'
            }}
          >
            {trend > 0 ? '+' : ''}
            {trend}%
            {trendLabel ? ` ${trendLabel}` : ''}
          </span>
        </div>

        <span
          className="font-medium truncate block"
          style={{
            fontSize: 'var(--text-xs)',
            color: 'hsl(var(--color-text-muted))',
            letterSpacing: '0.01em',
            maxWidth: '100%'
          }}
        >
          {label}
        </span>
      </div>
    </div>
  )
}