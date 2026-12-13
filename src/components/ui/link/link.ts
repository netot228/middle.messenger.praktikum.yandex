import BaseComponent from "../../../core/base-component";
import tmpl from "./link.hbs?raw";

interface LinkProps {
  href: string;
  content: string;
  className?: string;
  ariaLabel?: string;
  pastHtmlContent?: boolean;
}

export default class Link extends BaseComponent<LinkProps> {
  static componentName: string = "Link";
  protected template: string = tmpl;
}
