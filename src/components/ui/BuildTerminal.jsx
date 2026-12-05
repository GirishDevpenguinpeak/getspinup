import { totalCategories, totalServices } from '../../data/services'

/** Decorative "live build" console. */
export default function BuildTerminal() {
  return (
    <div className="build-terminal" aria-hidden="true">
      <div className="build-terminal__bar">
        <i /><i /><i />
        <span>spinup.os — live build</span>
        <em><b /> ONLINE</em>
      </div>
      <div className="build-terminal__body">
        <p><span>›</span> build <b>mobile-app</b><em>✓ shipped</em></p>
        <p><span>›</span> deploy <b>web-platform</b><em>✓ shipped</em></p>
        <p><span>›</span> train <b>ai-agent</b><em className="is-running">● running</em></p>
      </div>
      <div className="build-terminal__foot">
        <span>{totalServices} services</span>
        <span>{totalCategories} categories</span>
        <span>15+ countries</span>
      </div>
    </div>
  )
}
