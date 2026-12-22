import { Preloader } from '@krgaa/react-developer-burger-ui-components';
import { useEffect, useMemo, useState } from 'react';

import { AppHeader } from '@components/app-header/app-header';
import { BurgerConstructor } from '@components/burger-constructor/burger-constructor';
import { BurgerIngredients } from '@components/burger-ingredients/burger-ingredients';
import { getIngredients } from '@utils/api';

import styles from './app.module.css';

export const App = () => {
  const [ingredients, setIngredients] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  // Load the ingredients once, when the app is mounted
  useEffect(() => {
    getIngredients()
      .then(setIngredients)
      .catch(() => setHasError(true))
      .finally(() => setIsLoading(false));
  }, []);
  // No drag and drop yet: the burger is the first bun and all the other ingredients
  const bun = useMemo(
    () => ingredients.find((item) => item.type === 'bun'),
    [ingredients]
  );
  const fillings = useMemo(
    () => ingredients.filter((item) => item.type !== 'bun'),
    [ingredients]
  );

  // How many times each ingredient is used in the burger, by ingredient id
  const counts = useMemo(() => {
    const result = {};

    if (bun) {
      result[bun._id] = 2;
    }

    fillings.forEach((item) => {
      result[item._id] = (result[item._id] ?? 0) + 1;
    });

    return result;
  }, [bun, fillings]);
  return (
    <div className={styles.app}>
      <AppHeader />
      {isLoading && <Preloader />}
      {!isLoading && hasError && (
        <p className={`${styles.message} text text_type_main-medium mt-10`}>
          Не удалось загрузить ингредиенты. Попробуйте обновить страницу.
        </p>
      )}
      {!isLoading && !hasError && (
        <>
          <h1 className={`${styles.title} text text_type_main-large mt-10 mb-5 pl-5`}>
            Соберите бургер
          </h1>
          <main className={`${styles.main} pl-5 pr-5`}>
            <BurgerIngredients ingredients={ingredients} counts={counts} />
            <BurgerConstructor bun={bun} fillings={fillings} />
          </main>
        </>
      )}
    </div>
  );
};
