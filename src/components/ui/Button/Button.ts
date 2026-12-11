import BaseComponent from "../../../core/BaseComponent";
import tmpl from "./Button.hbs?raw";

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
