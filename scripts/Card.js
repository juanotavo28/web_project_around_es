export default class Card {
  constructor(data, cardSelector, handleCardImageClick) {
    this._name = data.name;
    this._link = data.link;
    this._cardSelector = cardSelector;
    this._onImageClick = onImageClick;
  }

  _getTemplate() {
    const cardElement = document
      .querySelector(this._cardSelector)
      .content.querySelector(".card")
      .cloneNode(true);

    return cardElement;
  }

  _handleLikeButtonClick() {
    this._likeButton.classList.toggle("card__like-button_is-active");
  }

  _handleDeleteButtonClick() {
    this._element.remove();
    this._element = null;
  }

  _handleCardImageClick() {    
    this._onImageClick({ name: this._name, link: this._link });
  }

  _setEventListeners() {
    this._likeButton.addEventListener("click", () => this._handleLikeButtonClick());
    this._deleteButton.addEventListener("click", () => this._handleDeleteButtonClick());
    this._cardImage.addEventListener("click", () => this._handleCardImageClick());
  }

  generateCard() {
    this._element = this._getTemplate();

    this._cardImage = this._element.querySelector(".card__image");
    this._likeButton = this._element.querySelector(".card__like-button");
    this._deleteButton = this._element.querySelector(".card__delete-button");

    this._element.querySelector(".card__title").textContent = this._name;
    this._cardImage.src = this._link;
    this._cardImage.alt = this._name;

    this._setEventListeners();

    return this._element;
  }
}