import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = [ "postLink" ]
  
  navigateToPost() {
    window.location.href = this.postLinkTarget.href
  }
}

