import { useState } from 'react'
import SectionHeading from '../ui/SectionHeading'
import Icon from '../ui/Icon'
import { serviceCategories, totalCategories, totalServices } from '../../data/services'

function ServiceCard({ service, categoryId, expanded, onToggle }) {
  const id = `${categoryId}-${service.title}`

  return (
    <article className={`service-card reveal ${expanded ? 'is-expanded' : ''}`}>
      <button
        type="button"
        className="service-card__toggle"
        onClick={onToggle}
        aria-expanded={expanded}
        aria-controls={`${id}-details`}
      >
        <span className="service-card__check"><Icon name="check" size={15} strokeWidth={2.8} /></span>
        <span className="service-card__title">{service.title}</span>
        <Icon name="chevron-down" size={17} className="service-card__chevron" />
      </button>
      <p className="service-card__description">{service.description}</p>
      <div className="service-card__details" id={`${id}-details`} hidden={!expanded}>
        <ul>
          {service.features.map((feature) => (
            <li key={feature}><Icon name="check-circle" size={14} />{feature}</li>
          ))}
        </ul>
      </div>
    </article>
  )
}

export default function Services({ showHeading = true }) {
  const [activeId, setActiveId] = useState(serviceCategories[0].id)
  const [expanded, setExpanded] = useState(null)
  const activeCategory = serviceCategories.find((category) => category.id === activeId) ?? serviceCategories[0]

  const selectCategory = (id) => {
    setActiveId(id)
    setExpanded(null)
  }

  return (
    <section className="section services" id="services">
      <div className="container">
        {showHeading && (
          <SectionHeading
            eyebrow="Our services"
            title="Everything Your Business Needs,"
            highlight="Under One Roof"
            subtitle={`${totalServices} specialized services across ${totalCategories} categories — from an MVP app to a full enterprise platform.`}
          />
        )}

        <div className="category-tabs" role="tablist" aria-label="Service categories">
          {serviceCategories.map((category) => (
            <button
              type="button"
              role="tab"
              key={category.id}
              aria-selected={category.id === activeId}
              className={`category-tab ${category.id === activeId ? 'is-active' : ''}`}
              onClick={() => selectCategory(category.id)}
            >
              <Icon name={category.icon} size={16} />
              {category.title}
            </button>
          ))}
        </div>

        <div className="services-panel reveal" role="tabpanel">
          <div className="services-panel__intro">
            <div className="services-panel__icon"><Icon name={activeCategory.icon} size={26} /></div>
            <div>
              <h3>{activeCategory.title}</h3>
              <p>{activeCategory.intro}</p>
            </div>
            <span className="services-panel__count">{activeCategory.services.length} services</span>
          </div>

          <div className="services-grid">
            {activeCategory.services.map((service) => (
              <ServiceCard
                key={service.title}
                service={service}
                categoryId={activeCategory.id}
                expanded={expanded === service.title}
                onToggle={() => setExpanded(expanded === service.title ? null : service.title)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
