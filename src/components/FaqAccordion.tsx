import { useState } from 'react'
import { faq } from '../content/siteContent'
import { Icon } from './Icon'

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(faq.items[0]?.id ?? null)

  return (
    <ul className="faq-list">
      {faq.items.map((item) => {
        const isOpen = openId === item.id
        return (
          <li key={item.id} className="faq-item" id={`faq-${item.id}`}>
            <h3>
              <button
                type="button"
                className="faq-item__button"
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${item.id}`}
                onClick={() => setOpenId(isOpen ? null : item.id)}
              >
                <span className="faq-item__q" aria-hidden="true">
                  Q.
                </span>
                {item.question}
                <span className="faq-item__icon">
                  <Icon name="plus" size={20} />
                </span>
              </button>
            </h3>
            {isOpen && (
              <div
                id={`faq-panel-${item.id}`}
                className="faq-item__panel"
                role="region"
                aria-labelledby={`faq-${item.id}`}
              >
                {item.answer}
              </div>
            )}
          </li>
        )
      })}
    </ul>
  )
}
