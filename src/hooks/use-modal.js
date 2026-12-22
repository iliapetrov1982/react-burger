import { useCallback, useState } from 'react';

// Open/closed state of one modal window; call the hook once per modal
export const useModal = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Stable references: the modal keeps closeModal in the dependencies of its Escape effect
  const openModal = useCallback(() => setIsModalOpen(true), []);
  const closeModal = useCallback(() => setIsModalOpen(false), []);

  return { isModalOpen, openModal, closeModal };
};
