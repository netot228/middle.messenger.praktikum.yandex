import BaseComponent from "../../../core/base-component";
import tmpl from "./button.hbs?raw";

interface ButtonProps {
  type: string;
  className?: string;
  ariaLabel?: string;
  textContent?: string;
}

export default class Button extends BaseComponent<ButtonProps> {
  static componentName: string = "Button";
  protected template: string = tmpl;
}
