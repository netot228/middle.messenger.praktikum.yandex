import "./5xx.scss";
import BaseComponent from "../../core/base-component";
import tmpl from "./5xx.hbs?raw";
import renderComponent from "../../core/render-component";

export default class Page5xx extends BaseComponent {
  static componentName = "Page5xx";
  protected template = tmpl;
}

export function renderPage5xx(): HTMLElement {
  return renderComponent({ Component: Page5xx });
}
