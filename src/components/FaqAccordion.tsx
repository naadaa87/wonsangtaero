import { useState } from 'react'
import { faq } from '../content/siteContent'
import { Icon } from './Icon'

export interface FaqEntry {
  id: string
  question: string
  answer: string
}

/**
 * FAQ 아코디언. items 를 넘기지 않으면 메인 FAQ(siteContent.faq)를 보여줍니다.
 * 한 화면에 여러 개를 쓸 때는 idPrefix 로 id 충돌을 피합니다.
 */
export function FaqAccordion({
  items = faq.items,
  idPrefix = 'faq',
}: {
  items?: readonly FaqEntry[]
  idPrefix?: string
}) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null)

  return (
    <ul className="faq-list">
      {items.map((item) => {
        const isOpen = openId === item.id
        return (
          <li key={item.id} className="faq-item" id={`${idPrefix}-${item.id}`}>
            <h3>
              <button
                type="button"
                className="faq-item__button"
                aria-expanded={isOpen}
                aria-controls={`${idPrefix}-panel-${item.id}`}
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
                id={`${idPrefix}-panel-${item.id}`}
                className="faq-item__panel"
                role="region"
                aria-labelledby={`${idPrefix}-${item.id}`}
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
