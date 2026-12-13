import BaseComponent from "../../../core/BaseComponent";
import tmpl from "./RegistrationForm.hbs?raw";
import formValidator from "../../../helpers/formValidator";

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

      formValidator(form)
        .then(formData => {
          this.setProps({ ...Object.fromEntries(formData.entries()) });

          window.location.hash = "page=login";
        })
        .catch(err => {
          console.error(err);
        });
    },
  };
}
