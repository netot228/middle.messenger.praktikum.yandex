import "./InputPassword.scss";
import Input from "../Input";
import tmpl from "./InputPassword.hbs?raw";

export default class InputPassword extends Input {
  static componentName: string = "InputPassword";
  protected template: string = tmpl;

  protected onMount(): void {
    console.dir(this);
  }
}
