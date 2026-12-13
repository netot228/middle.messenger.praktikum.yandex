import BaseComponent from "../../../core/base-component";
import tmpl from "./input.hbs?raw";

export interface InputProps {
  inputId: string;
  type: string;
  name: string;
  required?: boolean;
  autocomplete?: boolean;
  needLabel: boolean;
  disabled?: boolean;
  needValidation?: boolean;
  validationRegExp?: string;
  value?: string;
  label?: string;
  ariaLabel?: string;
  className?: string;
  errorMessage?: string;
  noticeMessage?: string;
  pattern?: string;
}

export default class Input extends BaseComponent<InputProps> {
  static componentName: string = "Input";
  protected template: string = tmpl;

  // вынесем input чтобы напрямую можно было обращаться из формы, для проверок
  public inputField: HTMLInputElement | null = null;

  protected onMount() {
    this.inputField = this.refs.inputField as HTMLInputElement;
  }

  protected events = {
    focusout: (e: FocusEvent) => {
      // вместо blur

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

      const input = e.target as HTMLInputElement;

      // корректировка полей имени и фамилии в случае валидности, поставим первый символ uppercase за пользователя
      if ((input.name == "first_name" || input.name == "second_name") && input.validity.valid) {
        const value = input.value;
        const firstLetter = value[0];
        input.value = firstLetter.toUpperCase() + value.slice(1);
      }

      let addedClassName = "";
      let isFieldInvalid = false;

      if (!input.validity.valid) {
        isFieldInvalid = true;
        addedClassName = input.value === "" ? "notice" : "error";
      }

      if (input.name == "password" && !input.value.match(passCheckingRegexp)) {
        isFieldInvalid = true;
        addedClassName = "error";
      }

      if (isFieldInvalid) {
        const parent = input.parentElement as HTMLDivElement;
        parent.classList.add(addedClassName);
        setTimeout(() => {
          parent.classList.remove(addedClassName);
        }, 1500);
      }
    },
  };

  public getValue() {
    if (this.inputField) {
      return this.inputField.value;
    }
    return;
  }
  public getInput() {
    if (this.inputField) {
      return this.inputField;
    }
  }
}
