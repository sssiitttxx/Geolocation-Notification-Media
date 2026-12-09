export default class Post {
  constructor(text, coords) {
    this.text = text;
    this.coords = coords;
  }

  render() {
    const postElement = document.createElement('div');
    postElement.className = 'post-card';

    const lat = this.coords.latitude.toFixed(5);
    const lon = this.coords.longitude.toFixed(5);

    postElement.innerHTML = `
    <div class='post-text'>${this.text}</div>
    <div class='post-coords'>${lat}, ${lon}</div>
    `;

    return postElement;
  }
}