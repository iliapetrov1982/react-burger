import {
  Button,
  ConstructorElement,
  CurrencyIcon,
  DragIcon,
} from '@krgaa/react-developer-burger-ui-components';
import { useCallback, useMemo, useState } from 'react';

import { Modal } from '@components/modal/modal';
import { OrderDetails } from '@components/order-details/order-details';
import { TEST_ORDER_NUMBER } from '@utils/constants';

import styles from './burger-constructor.module.css';

export const BurgerConstructor = ({ ingredients }) => {
  const [isOrderOpen, setIsOrderOpen] = useState(false);

  // No drag and drop yet: take the first bun and all the other ingredients
  const bun = useMemo(
    () => ingredients.find((item) => item.type === 'bun'),
    [ingredients]
  );
  const fillings = useMemo(
    () => ingredients.filter((item) => item.type !== 'bun'),
    [ingredients]
  );

  // The bun is counted twice: top and bottom
  const total = useMemo(
    () =>
      (bun ? bun.price * 2 : 0) + fillings.reduce((sum, item) => sum + item.price, 0),
    [bun, fillings]
  );

  const handleOrderOpen = () => setIsOrderOpen(true);
  // Stable reference: the modal keeps it in the dependencies of its Escape effect
  const handleOrderClose = useCallback(() => setIsOrderOpen(false), []);
  return (
    <section className={`${styles.burger_constructor} pl-4`}>
      {bun && (
        <ConstructorElement
          type="top"
          isLocked={true}
          text={`${bun.name} (верх)`}
          price={bun.price}
          thumbnail={bun.image}
          extraClass={`${styles.bun} ml-8`}
        />
      )}
      <ul className={`${styles.list} custom-scroll mt-4 mb-4`}>
        {fillings.map((item) => (
          <li key={item._id} className={styles.item}>
            <DragIcon type="primary" />
            <ConstructorElement
              text={item.name}
              price={item.price}
              thumbnail={item.image}
            />
          </li>
        ))}
      </ul>
      {bun && (
        <ConstructorElement
          type="bottom"
          isLocked={true}
          text={`${bun.name} (низ)`}
          price={bun.price}
          thumbnail={bun.image}
          extraClass={`${styles.bun} ml-8`}
        />
      )}
      <div className={`${styles.total} mt-10 mr-4`}>
        <p className={`${styles.total_price} text text_type_digits-medium mr-10`}>
          <span className="mr-2">{total}</span>
          <CurrencyIcon type="primary" className={styles.total_icon} />
        </p>
        <Button htmlType="button" type="primary" size="large" onClick={handleOrderOpen}>
          Оформить заказ
        </Button>
      </div>
      {isOrderOpen && (
        <Modal onClose={handleOrderClose}>
          <OrderDetails number={TEST_ORDER_NUMBER} />
        </Modal>
      )}
    </section>
  );
};
