import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ["container", "template"]
  static values = { index: Number }

  connect() {
    if (!this.hasIndexValue) {
      this.indexValue = Date.now()
    }
  }

  add(event) {
    event.preventDefault()

    const content = this.templateTarget.innerHTML.replace(/NEW_RECORD/g, new Date().getTime())
    const tempDiv = document.createElement("div")
    tempDiv.innerHTML = content
    const newElement = tempDiv.firstElementChild

    this.containerTarget.appendChild(newElement)

    // ✅ Re-initialize Trix editor
    if (window.Trix) {
      // This will re-process any new trix-editor elements
      document.querySelectorAll("trix-editor").forEach(editor => {
        if (!editor.editor) {
          window.Trix.config.attachments.preview.caption = false
          new window.Trix.Editor(editor)
        }
      })
    }
  }

  remove(event) {
    event.preventDefault()
    const noteField = event.target.closest(".note-nested-fields")
    const destroyInput = noteField.querySelector("input[name*='_destroy']")
    if (destroyInput) destroyInput.value = "1"
    noteField.style.display = "none"
  }
}
