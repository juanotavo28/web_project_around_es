import Card from "./Card.js";
import FormValidator from "./FormValidator.js";
import Section from "./Section.js";
import PopupWithImage from "./PopupWithImage.js";
import PopupWithForm from "./PopupWithForm.js";
import UserInfo from "./UserInfo.js";

const validationConfig = {
  inputSelector: ".popup__input",
  submitButtonSelector: ".popup__button",
  inactiveButtonClass: "popup__button_disabled",
  inputErrorClass: "popup__input_type_error",
  errorClass: "popup__input-error_active",
};

const initialCards = [
  { name: "Valle de Yosemite", link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_yosemite.jpg" },
  { name: "Lago Louise", link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lake-louise.jpg" },
  { name: "Montañas Calvas", link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_bald-mountains.jpg" },
  { name: "Latemar", link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_latemar.jpg" },
  { name: "Parque Nacional de la Vanoise", link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_vanoise.jpg" },
  { name: "Lago di Braies", link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lago.jpg" },
];

// --- Elementos del DOM ---
const editButton = document.querySelector(".profile__edit-button");
const addButton = document.querySelector(".profile__add-button");
const profileForm = document.querySelector("#edit-profile-form");
const newCardForm = document.querySelector("#new-card-form");
const nameInput = profileForm.querySelector(".popup__input_type_name");
const descriptionInput = profileForm.querySelector(".popup__input_type_description");

// --- Validadores de formulario ---
const profileFormValidator = new FormValidator(validationConfig, profileForm);
profileFormValidator.setEventListeners();

const newCardFormValidator = new FormValidator(validationConfig, newCardForm);
newCardFormValidator.setEventListeners();

// --- Información del usuario ---
const userInfo = new UserInfo({
  nameSelector: ".profile__title",
  jobSelector: ".profile__description",
});

// --- Popup de imagen ---
const imagePopup = new PopupWithImage("#image-popup");
imagePopup.setEventListeners();

// --- Tarjetas ---
function createCard(cardData) {
  const card = new Card(cardData, "#card-template", (data) => imagePopup.open(data));
  return card.generateCard();
}

const cardsList = new Section(
  {
    items: initialCards,
    renderer: (cardData) => {
      cardsList.addItem(createCard(cardData));
    },
  },
  ".cards__list"
);

cardsList.renderItems();

// --- Popup de editar perfil ---
const editPopup = new PopupWithForm("#edit-popup", ({ name, description }) => {
  userInfo.setUserInfo({ name, job: description });
  editPopup.close();
});
editPopup.setEventListeners();

editButton.addEventListener("click", () => {
  const { name, job } = userInfo.getUserInfo();
  nameInput.value = name;
  descriptionInput.value = job;
  profileFormValidator.resetValidation();
  editPopup.open();
});

// --- Popup de nueva tarjeta ---
const newCardPopup = new PopupWithForm("#new-card-popup", (values) => {
  cardsList.addItem(createCard({ name: values["place-name"], link: values.link }));
  newCardPopup.close();
});
newCardPopup.setEventListeners();

addButton.addEventListener("click", () => {
  newCardFormValidator.resetValidation();
  newCardPopup.open();
});