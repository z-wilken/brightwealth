
"use client";

// Modal functions
export function openModal(type: string) {
  const modalId = type + 'Modal';
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

export function closeModal(type: string) {
  const modalId = type + 'Modal';
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
    
    const form = modal.querySelector('form');
    if (form) {
      form.reset();
      const successMsg = modal.querySelector('.success-message');
      if (successMsg) {
        successMsg.classList.remove('show');
      }
    }
  }
}

// Close modal when clicking outside
export function initializeModalEventListeners() {
    document.addEventListener('click', (e) => {
        if ((e.target as HTMLElement).classList.contains('modal')) {
            const modalId = (e.target as HTMLElement).id;
            const modalType = modalId.replace('Modal', '');
            closeModal(modalType);
        }
    });
}
