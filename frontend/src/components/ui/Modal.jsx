import { X } from 'lucide-react';

export const Modal = ({ title, children, onClose }) => (
  <div className="fixed inset-0 z-50 flex items-end bg-black/40 md:items-center md:justify-center">
    <section className="h-full w-full overflow-auto bg-card p-5 md:h-auto md:max-h-[90vh] md:max-w-2xl md:rounded-2xl md:border md:border-borderColor md:p-6">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-xl font-semibold">{title}</h2>
        <button className="rounded-lg p-2 text-textSecondary hover:bg-background" onClick={onClose} aria-label="Close modal">
          <X size={22} />
        </button>
      </div>
      {children}
    </section>
  </div>
);
