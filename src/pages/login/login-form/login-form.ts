import BaseComponent from "../../../core/base-component";
import tmpl from "./login-form.hbs?raw";
import formValidator from "../../../helpers/form-validator";

export default class LoginForm extends BaseComponent {
  static componentName = "LoginForm";
  protected template = tmpl;

  protected events = {
    submit: (e: Event) => {
      e.preventDefault();

      const form = e.target as HTMLFormElement;

      formValidator(form).then(formData => {
        this.setProps({ ...Object.fromEntries(formData.entries()) });

        // пока не проверяем форму
        // должен идти запрос к апи для проверки введенных данных
        // если все хорошо направляем на страницу чата
        // window.location.hash = "page=chat";
      });
    },
  };
}
