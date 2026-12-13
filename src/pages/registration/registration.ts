import "./registration.scss";
import BaseComponent from "../../core/base-component";
import tmpl from "./registration.hbs?raw";

export default class Registration extends BaseComponent {
  static componentName = "Registration";
  protected template = tmpl;
}

export function renderRegistration() {
  return new Registration({}).getElement();
}
