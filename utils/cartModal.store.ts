import { create } from 'zustand';

interface CartModalState {
  isOpen: boolean;
  openCartModal: () => void;
  closeCartModal: () => void;
}

const useCartModalStore = create<CartModalState>((set) => ({
  isOpen: false,
  openCartModal: () => set({ isOpen: true }),
  closeCartModal: () => set({ isOpen: false }),
}));

export default useCartModalStore;
