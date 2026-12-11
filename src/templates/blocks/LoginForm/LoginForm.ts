import BaseComponent from "../../../core/BaseComponent";
import tmpl from "./LoginForm.hbs?raw";

export default class LoginForm extends BaseComponent {
  static componentName = "LoginForm";
  protected template = tmpl;

  protected events = {
    submit: (e: Event) => {
      e.preventDefault();
      // так как рефы у нас в базовом компоненте прописаны как Element то чтобы прочитать value у инпута, надо его объявить как HTMLInputElement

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

      alert("you passed");
      console.dir(this);
    },
  };
}
