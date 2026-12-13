import "./404.scss";
import BaseComponent from "../../core/base-component";
import tmpl from "./404.hbs?raw";

export default class Page404 extends BaseComponent {
  static componentName = "Page404";
  protected template = tmpl;
}

export function renderPage404() {
  return new Page404({}).getElement();
}
