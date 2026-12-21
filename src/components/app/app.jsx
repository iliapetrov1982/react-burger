import { Preloader } from '@krgaa/react-developer-burger-ui-components';
import { useEffect, useState } from 'react';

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
            <BurgerIngredients ingredients={ingredients} />
            <BurgerConstructor ingredients={ingredients} />
          </main>
        </>
      )}
    </div>
  );
};
