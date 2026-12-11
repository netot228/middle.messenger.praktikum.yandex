import BaseComponent from "../../../core/BaseComponent";
import tmpl from "./Input.hbs?raw";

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

  protected events = {
    focusout: (e: FocusEvent) => {
      // вместо blur
      const input = e.target as HTMLInputElement;

      if (!input.validity.valid) {
        const parent = input.parentElement as HTMLDivElement;
        parent.classList.add("alarm");
        setTimeout(() => {
          parent.classList.remove("alarm");
        }, 1500);
      }
    },
  };
}
