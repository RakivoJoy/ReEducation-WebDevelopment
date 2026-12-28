/** Wire the single sample fault to a native modal. Reload restores the static report. */
export function setupRepair(doc) {
  const trigger = doc.querySelector('#repair')
  const dialog = doc.querySelector('dialog')
  const cancel = doc.querySelector('#cancel')
  const confirm = doc.querySelector('#confirm')
  if (typeof dialog.showModal !== 'function') return

  trigger.hidden = false
  trigger.addEventListener('click', () => dialog.showModal())
  cancel.addEventListener('click', () => dialog.close())

  // The dialog has exactly two tab stops. Wrap before Tab reaches browser controls.
  dialog.addEventListener('keydown', (event) => {
    if (event.key !== 'Tab') return
    const boundary = event.shiftKey ? cancel : confirm
    if (event.target === boundary) {
      event.preventDefault()
      event.shiftKey ? confirm.focus() : cancel.focus()
    }
  })

  confirm.addEventListener(
    'click',
    () => {
      dialog.close()
      doc.querySelector('.report').remove()
      doc.querySelector('#fault-count').textContent = '0'
      // The trigger is gone. Keep keyboard users at the updated section.
      doc.querySelector('#faults').focus()
      doc.querySelector('[role="status"]').textContent = 'Space 14 repaired. No current faults.'
    },
    { once: true },
  )
}

if (typeof document !== 'undefined') setupRepair(document)
