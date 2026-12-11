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

      const form = e.target as HTMLFormElement;
      const invalid = Array.from(form.querySelectorAll("input")).filter(input => {
        console.dir(input);
        if (!input.validity.valid) {
          const parent = input.parentElement as HTMLDivElement;
          parent.classList.add("alarm");
          setTimeout(() => {
            parent.classList.remove("alarm");
          }, 1500);
        }
        return !input.validity.valid;
      });

      if (invalid.length) {
        // подсветить alertMessage, вернуть фокус в первое невалидное поле
        invalid[0].focus();
        return;
      }

      console.dir(this);
    },
  };
}
