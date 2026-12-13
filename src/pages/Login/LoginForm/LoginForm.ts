import BaseComponent from "../../../core/BaseComponent";
import tmpl from "./LoginForm.hbs?raw";

export default class LoginForm extends BaseComponent {
  static componentName = "LoginForm";
  protected template = tmpl;

  protected events = {
    submit: (e: Event) => {
      e.preventDefault();

      const form = e.target as HTMLFormElement;
      const invalid = Array.from(form.querySelectorAll("input")).filter(input => {
        let addedClassName = "";
        let isFieldInvalid = false;

        if (!input.validity.valid) {
          isFieldInvalid = true;
          addedClassName = input.value === "" ? "notice" : "error";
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
        return;
      }

      const formData = new FormData(form);
      console.table([...formData.entries()]);

      // пока не проверяем форму
      // должен идти запрос к апи для проверки введенных данных
      // если все хорошо направляем на страницу чата
      // window.location.hash = "page=chat";
    },
  };
}
