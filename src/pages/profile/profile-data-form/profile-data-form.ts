import BaseComponent from "../../../core/base-component";
import tmpl from "./profile-data-form.hbs?raw";

export interface ProfileDataFormProps {
  currentPassword?: string;
}

export default class ProfileDataForm extends BaseComponent<ProfileDataFormProps> {
  static componentName: string = "ProfileDataForm";
  protected template: string = tmpl;
}
