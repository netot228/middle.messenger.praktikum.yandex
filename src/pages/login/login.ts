import "./login.scss";
import BaseComponent from "../../core/base-component";
import tmpl from "./login.hbs?raw";
import renderComponent from "../../core/render-component";

export default class Login extends BaseComponent {
  static componentName = "Login";
  protected template = tmpl;
}

export function renderLogin(): HTMLElement {
  return renderComponent({ Component: Login });
}
