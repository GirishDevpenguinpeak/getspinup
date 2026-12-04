import { useState } from 'react'
import SectionHeading from '../ui/SectionHeading'
import Icon from '../ui/Icon'
import { customerTypes, itTools } from '../../data/audience'

const tabs = [
  { id: 'clients', label: 'Customer Types', icon: 'users' },
  { id: 'tools', label: 'IT Tools', icon: 'cpu' },
]

const panels = [
  { id: 'clients', items: customerTypes },
  { id: 'tools', items: itTools },
]

function AudienceCard({ item, index }) {
  return (
    <article className="audience__card" style={{ '--i': index }}>
      <span className="audience__card-icon"><Icon name={item.icon} size={20} /></span>
      <span className="audience__card-label">{item.label}</span>
    </article>
  )
}

export default function AudienceSwitch() {
  const [active, setActive] = useState('clients')
  const activePanel = panels.find((panel) => panel.id === active)

  const handleKeyDown = (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    const next = active === 'clients' ? 'tools' : 'clients'
    setActive(next)
    document.getElementById(`audience-tab-${next}`)?.focus()
  }

  return (
    <section className="section audience" id="who-we-help">
      <div className="container">
        <SectionHeading
          eyebrow="Who we help"
          align="left"
          title="Industries we serve,"
          highlight="tools we master."
          subtitle="Pick a tab to explore the businesses we build for and the technical stack we use to launch, automate and scale them."
        />

        <div className="audience__switch" role="tablist" aria-label="Switch between customer types and IT tools">
          <span
            className="audience__thumb"
            style={{ '--tab-index': tabs.findIndex((tab) => tab.id === active) }}
            aria-hidden="true"
          />
          {tabs.map((tab) => (
            <button
              type="button"
              role="tab"
              id={`audience-tab-${tab.id}`}
              key={tab.id}
              aria-selected={active === tab.id}
              aria-controls={`audience-panel-${tab.id}`}
              tabIndex={active === tab.id ? 0 : -1}
              className={`audience__tab ${active === tab.id ? 'is-active' : ''}`}
              onClick={() => setActive(tab.id)}
              onKeyDown={handleKeyDown}
            >
              <Icon name={tab.icon} size={16} />
              {tab.label}
            </button>
          ))}
        </div>

        <div className="audience__stage">
          <div
            className="audience__panel"
            id={`audience-panel-${activePanel.id}`}
            key={activePanel.id}
            role="tabpanel"
            aria-labelledby={`audience-tab-${activePanel.id}`}
          >
            <div className="audience__grid">
              {activePanel.items.map((item, index) => (
                <AudienceCard key={`${activePanel.id}-${item.label}`} item={item} index={index} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
