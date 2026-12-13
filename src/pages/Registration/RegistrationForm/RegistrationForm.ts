import BaseComponent from "../../../core/BaseComponent";
import tmpl from "./RegistrationForm.hbs?raw";

export default class RegistrationForm extends BaseComponent {
  static componentName = "RegistrationForm";
  protected template = tmpl;

  onMount() {
    // console.dir(this);
  }
  protected events = {
    submit: (e: Event) => {
      e.preventDefault();

      // проверяем пароли
      /**
       * требование к паролю
       * 1 заглавная буква (?=.*[A-Z])
       * 1 цифра (?=.*\d)
       * допустимы буквы латинского алфавита и спецсимволы
       * !@#$%^&*_+\-=
       * итого
       */
      const passCheckingRegexp = /^(?=.*[A-Z])(?=.*\d)[A-Za-z\d!@#$%^&*_+\-=]{8,}$/;
      const form = e.target as HTMLFormElement;
      let passValueCheck = "";
      const invalid = Array.from(form.querySelectorAll("input")).filter(input => {
        let addedClassName = "";
        let isFieldInvalid = false;

        if (!input.validity.valid) {
          isFieldInvalid = true;
          addedClassName = input.value === "" ? "notice" : "error";
        }

        if (input.name == "password") {
          if (!input.value.match(passCheckingRegexp)) {
            addedClassName = "error";
            isFieldInvalid = true;
          } else {
            passValueCheck = input.value;
          }
        }
        if (input.name == "password_confirm" && passValueCheck != "") {
          if (input.value !== passValueCheck) {
            addedClassName = "error";
            isFieldInvalid = true;
          }
        }

        if (isFieldInvalid) {
          const parent = input.parentElement as HTMLDivElement;
          parent.classList.add(addedClassName);

          setTimeout(() => {
            parent.classList.remove(addedClassName);
          }, 1500);
        }

        return isFieldInvalid;
      });

      if (invalid.length) {
        // alert();
        console.error(invalid);
        return;
      }

      const formData = new FormData(form);

      console.table([...formData.entries()]);

      window.location.hash = "page=login";
    },
  };
}
