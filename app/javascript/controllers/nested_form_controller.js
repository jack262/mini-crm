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
    const content = this.templateTarget.innerHTML.replace(/NEW_RECORD/g, this.indexValue)
    this.containerTarget.insertAdjacentHTML("beforeend", content)
    this.indexValue++
  }

  remove(event) {
    event.preventDefault()

    const wrapper = event.target.closest(".nested-fields")
    if (!wrapper) return

    // Find ONLY the top-level contact _destroy input
    const destroyInput = Array.from(
      wrapper.querySelectorAll("input[type='hidden'][name$='[_destroy]']")
    ).find((input) => {
      const name = input.getAttribute("name")
      return /^company\[contacts_attributes\]\[\d+\]\[_destroy\]$/.test(name)
    })

    if (destroyInput) destroyInput.value = "1"

    wrapper.style.display = "none"
  }
}
