import { Counter, CurrencyIcon } from '@krgaa/react-developer-burger-ui-components';
import { memo } from 'react';

import styles from './ingredient-card.module.css';

const Card = ({ ingredient, count = 0, onClick }) => {
  const { name, price, image } = ingredient;

  return (
    <li className={styles.card} onClick={() => onClick(ingredient)}>
      {/* Counter positions itself in the top right corner of the nearest positioned parent */}
      {count > 0 && <Counter count={count} />}
      <img className={`${styles.image} ml-4 mr-4`} src={image} alt={name} />
      <p className={`${styles.price} text text_type_digits-default mt-2 mb-2`}>
        <span className="mr-2">{price}</span>
        <CurrencyIcon type="primary" />
      </p>
      <p className={`${styles.name} text text_type_main-default`}>{name}</p>
    </li>
  );
};

// memo: the card is rendered again only when its props change
export const IngredientCard = memo(Card);
