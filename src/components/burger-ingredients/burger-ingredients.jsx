import { Tab } from '@krgaa/react-developer-burger-ui-components';
import { useMemo, useRef, useState } from 'react';

import { IngredientCard } from '@components/ingredient-card/ingredient-card';

import styles from './burger-ingredients.module.css';

// Order of tabs and sections, as in the design
const GROUPS = [
  { type: 'bun', title: 'Булки' },
  { type: 'sauce', title: 'Соусы' },
  { type: 'main', title: 'Начинки' },
];

export const BurgerIngredients = ({ ingredients }) => {
  const [activeTab, setActiveTab] = useState('bun');
  // DOM nodes of the sections by ingredient type
  const sectionRefs = useRef({});

  // Split the flat list into sections once per new ingredients array
  const groups = useMemo(
    () =>
      GROUPS.map((group) => ({
        ...group,
        items: ingredients.filter((item) => item.type === group.type),
      })),
    [ingredients]
  );

  const handleTabClick = (type) => {
    setActiveTab(type);
    sectionRefs.current[type]?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className={styles.burger_ingredients}>
      <nav>
        <ul className={styles.menu}>
          {GROUPS.map(({ type, title }) => (
            <Tab
              key={type}
              value={type}
              active={activeTab === type}
              onClick={handleTabClick}
            >
              {title}
            </Tab>
          ))}
        </ul>
      </nav>
      <div className={`${styles.content} custom-scroll`}>
        {groups.map(({ type, title, items }) => (
          <section
            key={type}
            ref={(node) => {
              sectionRefs.current[type] = node;
            }}
            className="pt-10"
          >
            <h2 className="text text_type_main-medium mb-6">{title}</h2>
            <ul className={`${styles.list} pl-4`}>
              {items.map((item) => (
                <IngredientCard key={item._id} ingredient={item} />
              ))}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
};
