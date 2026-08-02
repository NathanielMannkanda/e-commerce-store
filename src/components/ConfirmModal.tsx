import { AnimatePresence, motion } from 'framer-motion'

interface ConfirmModalProps {
  isOpen: boolean
  title: string
  message: string
  note?: string
  confirmLabel?: string
  cancelLabel?: string
  danger?: boolean
  loading?: boolean
  onConfirm: () => void
  onCancel: () => void
}

const ConfirmModal = ({
  isOpen,
  title,
  message,
  note,
  confirmLabel = 'Confirm',
  cancelLabel = 'Go Back',
  danger = false,
  loading = false,
  onConfirm,
  onCancel,
}: ConfirmModalProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onCancel}
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center px-4 py-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-zinc-900 rounded-3xl p-6 sm:p-8 shadow-xl w-full max-w-md dark:text-white"
          >
            <h2 className="text-xl sm:text-2xl font-bold mb-3">
              {title}
            </h2>

            <p className="text-zinc-600 dark:text-zinc-400 mb-4">
              {message}
            </p>

            {note && (
              <p className="text-sm text-pink-500 bg-pink-50 dark:bg-zinc-800 rounded-2xl px-4 py-3 mb-6">
                {note}
              </p>
            )}

            <div className="flex flex-col-reverse sm:flex-row gap-3 sm:justify-end">
              <button
                onClick={onCancel}
                className="px-5 py-3 rounded-2xl border border-pink-200 dark:border-zinc-700 hover:bg-pink-50 dark:hover:bg-zinc-800 transition font-medium w-full sm:w-auto"
              >
                {cancelLabel}
              </button>

              <button
                onClick={onConfirm}
                disabled={loading}
                className={`px-5 py-3 rounded-2xl text-white transition font-medium w-full sm:w-auto ${
                  danger
                    ? 'bg-red-500 hover:bg-red-600'
                    : 'bg-pink-500 hover:bg-pink-600'
                }`}
              >
                {loading ? 'Processing...' : confirmLabel}
              </button>
            </div>

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default ConfirmModal
