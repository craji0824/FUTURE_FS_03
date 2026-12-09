import { useRef, useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { menuCategories, menuTabs } from '../data/cafeData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Menu({ onInspectImage }) {
  const [activeTab, setActiveTab] = useState('all');
  const [headerRef, headerVisible] = useScrollReveal();
  const tabRefs = useRef([]);

  const visibleCategories =
    activeTab === 'all'
      ? menuCategories
      : menuCategories.filter((cat) => cat.id === activeTab);

  const handleTabKeyDown = (event, index) => {
    let nextIndex = index;
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % menuTabs.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + menuTabs.length) % menuTabs.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = menuTabs.length - 1;
    } else {
      return;
    }
    event.preventDefault();
    setActiveTab(menuTabs[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section id="menu" className="section-band section-surface">
      <div className="container section-stack">
        <div
          ref={headerRef}
          className={`menu-header reveal-up${headerVisible ? ' is-visible' : ''}`}
        >
          <div className="menu-header__titles">
            <span className="text-label-md eyebrow">Curated Offerings</span>
            <h2 className="text-headline-lg">The Café Menu</h2>
          </div>
          <p className="text-body-sm menu-header__sub">
            Handcrafted espresso beverages, slow-steeped cold brews, and
            artisanal desserts prepared fresh throughout the day.
          </p>
        </div>

        <div className="menu-tabs-wrapper">
          <div role="tablist" aria-label="Menu categories" className="tablist">
            {menuTabs.map((tab, index) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  role="tab"
                  id={`tab-${tab.id}`}
                  type="button"
                  aria-selected={isSelected}
                  aria-controls={`panel-${tab.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveTab(tab.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={`menu-tab text-label-lg${
                    isSelected ? ' menu-tab--active' : ''
                  }`}
                >
                  <span className="menu-tab__full">{tab.label}</span>
                  <span className="menu-tab__short">{tab.shortLabel}</span>
                </button>
              );
            })}
          </div>

          <div
            key={activeTab}
            role="tabpanel"
            id={`panel-${activeTab}`}
            aria-labelledby={`tab-${activeTab}`}
            tabIndex={0}
            className="menu-panel"
          >
            {visibleCategories.map((category) => (
              <div key={category.id} className="menu-category-group">
                {activeTab === 'all' && (
                  <div className="menu-category-header">
                    <h3 className="text-headline-sm menu-category-title">
                      {category.title}
                    </h3>
                    <span className="text-label-sm menu-category-tag">
                      {category.tag}
                    </span>
                  </div>
                )}

                <div
                  className={`menu-grid${
                    category.columns === 2 && activeTab !== 'all'
                      ? ' menu-grid--two'
                      : category.columns === 2
                      ? ' menu-grid--two'
                      : ''
                  }`}
                >
                  {category.items.map((item) => (
                    <article key={item.id} className="menu-card">
                      <button
                        type="button"
                        onClick={() =>
                          onInspectImage?.({
                            image: item.image,
                            alt: item.alt,
                            title: item.name,
                            category: `${category.title} · ${item.price}`,
                            caption: item.description,
                          })
                        }
                        aria-label={`View details and larger image of ${item.name}`}
                        className="menu-card__trigger"
                      >
                        <div className="menu-card__media">
                          <img
                            src={item.image}
                            alt={item.alt}
                            loading="lazy"
                            className="menu-card__img"
                          />
                          <span className="menu-card__zoom-hint" aria-hidden="true">
                            <Maximize2 size={15} strokeWidth={1.75} />
                          </span>
                        </div>

                        <div className="menu-card__body">
                          <header className="menu-card__header">
                            <h4 className="text-title-lg menu-card__title">
                              {item.name}
                            </h4>
                            <span className="text-title-md menu-card__price tabular-nums">
                              {item.price}
                            </span>
                          </header>
                          <p className="text-body-sm menu-card__desc">
                            {item.description}
                          </p>
                        </div>
                      </button>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
