import styles from './ingredient-details.module.css';

// Nutrition columns, in the order of the design
const NUTRITION = [
  { key: 'calories', label: 'Калории,ккал' },
  { key: 'proteins', label: 'Белки, г' },
  { key: 'fat', label: 'Жиры, г' },
  { key: 'carbohydrates', label: 'Углеводы, г' },
];

export const IngredientDetails = ({ ingredient }) => {
  return (
    <div className={`${styles.details} pb-15`}>
      <img className={styles.image} src={ingredient.image_large} alt={ingredient.name} />
      <h3 className="text text_type_main-medium mt-4">{ingredient.name}</h3>
      <ul className={styles.nutrition}>
        {NUTRITION.map(({ key, label }) => (
          <li key={key} className={`${styles.nutrition_item} text_color_inactive`}>
            <span className="text text_type_main-default">{label}</span>
            <span className="text text_type_digits-default mt-2">{ingredient[key]}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};
