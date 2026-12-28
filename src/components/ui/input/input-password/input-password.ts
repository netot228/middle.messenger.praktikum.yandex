import "./input-password.scss";
import Input from "../input";
import tmpl from "./input-password.hbs?raw";

export default class InputPassword extends Input {
  static componentName: string = "InputPassword";
  protected template: string = tmpl;

  protected onMount(): void {
    console.dir(this);
  }
}
