import BaseComponent from "../../../core/BaseComponent";
import tmpl from "./ProfileDataForm.hbs?raw";

export interface ProfileDataFormProps {
  currentPassword?: string;
}

export default class ProfileDataForm extends BaseComponent<ProfileDataFormProps> {
  static componentName: string = "ProfileDataForm";
  protected template: string = tmpl;
}
