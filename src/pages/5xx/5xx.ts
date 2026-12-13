import "./5xx.scss";
import BaseComponent from "../../core/base-component";
import tmpl from "./5xx.hbs?raw";

export default class Page5xx extends BaseComponent {
  static componentName = "Page5xx";
  protected template = tmpl;
}

export function renderPage5xx() {
  return new Page5xx({}).getElement();
}
