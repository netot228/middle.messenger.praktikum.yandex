import "./Registration.scss";
import BaseComponent from "../../../core/BaseComponent";
import tmpl from "./Registration.hbs?raw";

export default class Registration extends BaseComponent {
  static componentName = "Registration";
  protected template = tmpl;
}

export function renderRegistration() {
  return new Registration({}).getElement();
}
