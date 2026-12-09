import Post from "./Post";
import parseCoordinates from "./CoordParser";

export default class Timeline {
  constructor() {
    this.timelineContainer = document.getElementById('timeline');
    this.input = document.getElementById('post-input');
    
    // Элементы модалки
    this.modal = document.getElementById('coord-modal');
    this.coordInput = document.getElementById('coord-input');
    this.coordError = document.getElementById('coord-error');
    this.btnCancel = document.getElementById('btn-cancel');
    this.btnOk = document.getElementById('btn-ok');

    this.pendingText = null;
    this.init();
  }

  init() {
    this.input.addEventListener('keypress' , (e) => {
      if(e.key === 'Enter') {
        const text = e.target.value.trim();
        if(text) {
          this.handleNewPost(text);
          this.input.value = '';
        }
      }
    });

    this.btnCancel.addEventListener('click', () => this.closeModal());
    this.btnOk.addEventListener('click', () => this.handleManualCoords());
  }
  // Вызывается, когда пользователь нажал Enter
  handleNewPost(text) {
    this.pendingText = text;

    if (!navigator.geolocation) {
      alert('Ваш браузер не поддерживаеь геолокацию');
      this.openModal();
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const coords = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude
        };
        this.addPost(text, coords);
      },
      (error) => {
        console.warn('Ошибка геолокации: ', error);
        this.openModal();
      }
    );
  }

  addPost(text, coords) {
    const post = new Post(text, coords);
    const postElement = post.render();
    this.timelineContainer.prepend(postElement);
  }

  openModal() {
    this.modal.classList.remove('hidden');
    this.coordError.classList.add('hidden');
    this.coordInput.value = '';
    this.coordInput.focus();
  }
  closeModal() {
    this.modal.classList.add('hidden');
    this.pendingText = null;
  }

  handleManualCoords() {
    const rawInput = this.coordInput.value;

    try {
      const coords = parseCoordinates(rawInput);
      this.addPost(this.pendingText, coords);
      this.closeModal();
    } catch (error){
      this.coordError.textContent = error.message;
      this.coordError.classList.remove('hidden');
    }
  }
}