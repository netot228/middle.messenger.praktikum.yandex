import "./login.scss";
import BaseComponent from "../../core/base-component";
import tmpl from "./login.hbs?raw";

export default class Login extends BaseComponent {
  static componentName = "Login";
  protected template = tmpl;
}

export function renderLogin() {
  return new Login({}).getElement();
}
