import { useMemo, useState } from 'react'
import PageHeader from '../components/PageHeader.jsx'
import StatCard from '../components/StatCard.jsx'
import BuggyModal from '../components/BuggyModal.jsx'
import { projects, invoices } from '../data/mockData.js'
import { BarChart3, CircleCheckBig, ShoppingBag, TriangleAlert } from 'lucide-react'

export default function Dashboard({ search }) {
  const [open, setOpen] = useState(false)
  const [message, setMessage] = useState('')
  const totalBudget = useMemo(() => projects.reduce((sum, project) => sum + project.budget, 0), [])
  const unpaid = invoices.filter((invoice) => !invoice.paid).reduce((sum, invoice) => sum + invoice.amount, 0)
  const filtered = projects.filter((project) => project.name.toLowerCase().includes(search))

  return (
    <>
      <PageHeader
        eyebrow="Overview"
        title="Executive Dashboard"
        description="A compact operations dashboard with many hidden UI and state issues for candidates to improve."
        action={<button aria-label="Create summary button" title='Create summary' className="primary-btn" onClick={() => setOpen(true)}>Create summary</button>}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mb-5 gap-3">
        <StatCard
          label="Active projects"
          value={projects.length}
          trend={12}
          trendLabel="this month"
          icon={ShoppingBag}
          iconBg="hsl(var(--color-info) / 0.08)"
          iconColor="hsl(var(--color-info))"
        />

        <StatCard
          label="Total budget"
          value={`£${totalBudget.toLocaleString()}`}
          trend={-4}
          trendLabel="this month"
          icon={BarChart3}
          iconBg="hsl(var(--color-success) / 0.08)"
          iconColor="hsl(var(--color-success))"
        />

        <StatCard
          label="Unpaid invoices"
          value={`£${unpaid.toLocaleString()}`}
          trend={8}
          trendLabel="pending"
          icon={TriangleAlert}
          iconBg="hsl(var(--color-warning) / 0.08)"
          iconColor="hsl(var(--color-warning))"
        />

        <StatCard
          label="Avg health"
          value="62%"
          trend={-11}
          trendLabel="health"
          icon={CircleCheckBig}
          iconBg="hsl(var(--color-success) / 0.08)"
          iconColor="hsl(var(--color-success))"
        />
      </div>
      <div className="content-grid two-col">
        <section className="panel oversized-panel">
          <h2 className="font-bold shrink-0 mb-1" style={{ fontSize: '20px', color: 'hsl(var(--color-text-primary))', lineHeight: 1.1 }}>
            Project health
          </h2>
          <div className="health-list">
            {filtered.map((project) => (
              <div className='health-main' key={project.id}>
                <span style={{
                  fontSize: 'var(--text-md)',
                  color: 'hsl(var(--color-text-muted))',
                  letterSpacing: '0.01em',
                  maxWidth: '100%'
                }}>{project.name}</span>
                <div className="health-row">
                  <div className="health-bar"><i style={{ width: `${project.health}%` }} /></div>
                  <b>{project.health}%</b>
                </div>
              </div>
            ))}
          </div>
        </section>
        <section className="panel notes-panel">
          <h2 className="font-bold shrink-0 mb-2"
            style={{ fontSize: '20px', color: 'hsl(var(--color-text-primary))', lineHeight: 1.1 }}>Today</h2>

          <p className='mb-2' style={{ fontSize: 'var(--text-md)', color: 'hsl(var(--color-text-muted))', }}>Review blocked work, confirm invoices, and update client-facing status.</p>

          <textarea className='custom-textarea' value={message} onChange={(e) => setMessage(e.target.value)} placeholder='Write comment here..' />
        </section>
      </div>
      <BuggyModal title="Generate summary" open={open} onClose={() => setOpen(false)}>
        <p className='my-3 pt-3' style={{ fontSize: 'var(--text-md)', color: 'hsl(var(--color-text-muted))', }}>This modal intentionally has focus, escape-key, and click propagation problems.</p>

        <input className='custom-input' placeholder="Summary name" autoFocus />
        <div className='flex justify-end mt-3'>
          <button aria-label="Generate button" className="primary-btn">Generate</button>
        </div>
      </BuggyModal>
    </>
  )
}
