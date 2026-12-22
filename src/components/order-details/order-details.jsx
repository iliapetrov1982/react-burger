import { CheckMarkIcon } from '@krgaa/react-developer-burger-ui-components';

import styles from './order-details.module.css';

export const OrderDetails = ({ number }) => {
  return (
    <div className={`${styles.details} pt-4 pb-30`}>
      <p className={`${styles.number} text text_type_digits-large`}>{number}</p>
      <p className="text text_type_main-medium mt-8">идентификатор заказа</p>
      <div className={`${styles.done} mt-15 mb-15`}>
        <CheckMarkIcon type="primary" className={styles.done_icon} />
      </div>
      <p className="text text_type_main-default">Ваш заказ начали готовить</p>
      <p className="text text_type_main-default text_color_inactive mt-2">
        Дождитесь готовности на орбитальной станции
      </p>
    </div>
  );
};
