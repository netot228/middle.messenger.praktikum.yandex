import "./Profile.scss";
import BaseComponent from "../../core/BaseComponent";
import tmpl from "./Profile.hbs?raw";

export interface ProfileProps {
  currentPassword?: string;
}

export default class Profile extends BaseComponent<ProfileProps> {
  static componentName: string = "Profile";
  protected template: string = tmpl;
}

export function renderProfile() {
  return new Profile({}).getElement();
}
