import { CloseIcon } from '@krgaa/react-developer-burger-ui-components';
import { useEffect } from 'react';
import { createPortal } from 'react-dom';

import { ModalOverlay } from '@components/modal-overlay/modal-overlay';

import styles from './modal.module.css';

const modalRoot = document.getElementById('modals');

export const Modal = ({ title, onClose, children }) => {
  // Close on Escape while the modal is on the page
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return createPortal(
    <>
      <ModalOverlay onClose={onClose} />
      <div
        className={`${styles.modal} custom-scroll pt-10 pr-10 pl-10`}
        role="dialog"
        aria-modal="true"
      >
        <header className={styles.header}>
          <h2 className="text text_type_main-large">{title}</h2>
          <button
            className={styles.close}
            type="button"
            aria-label="Закрыть"
            onClick={onClose}
          >
            <CloseIcon type="primary" />
          </button>
        </header>
        {children}
      </div>
    </>,
    modalRoot
  );
};
