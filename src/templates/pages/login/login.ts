import "./Login.scss";
import BaseComponent from "../../../core/BaseComponent";
import tmpl from "./Login.hbs?raw";

export default class Login extends BaseComponent {
  static componentName = "Login";
  protected template = tmpl;
}

export function renderLogin() {
  return new Login({}).getElement();
}
