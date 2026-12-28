import "./registration.scss";
import BaseComponent from "../../core/base-component";
import tmpl from "./registration.hbs?raw";
import renderComponent from "../../core/render-component";

export default class Registration extends BaseComponent {
  static componentName = "Registration";
  protected template = tmpl;
}

export function renderRegistration(): HTMLElement {
  return renderComponent({ Component: Registration });
}
