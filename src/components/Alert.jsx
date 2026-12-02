/**
 * Alert shows a short message at the top of the screen,
 * e.g. "Item already added to the cart". Nothing is shown when message is empty.
 *
 * Props:
 *  - message: the text to show
 *  - onClose: called when the user dismisses it
 */
function Alert({ message, onClose }) {
  if (!message) return null;

  return (
    <div
      role="alert"
      className="animate-slide-down fixed left-1/2 top-20 z-50 flex w-[90%] max-w-sm -translate-x-1/2 items-center gap-3 rounded-xl bg-amber-50 px-4 py-3 text-amber-800 shadow-lg ring-1 ring-amber-200"
    >
      <span className="text-xl" aria-hidden="true">⚠️</span>
      <p className="flex-1 text-sm font-medium">{message}</p>
      <button type="button" onClick={onClose} className="text-amber-500 hover:text-amber-700" aria-label="Dismiss alert">
        ✕
      </button>
    </div>
  );
}

export default Alert;
