import BaseComponent from "../../../core/BaseComponent";
import type { EventListType } from "../../../types/eventTypes";
import tmpl from "./ProfileDataForm.hbs?raw";

export interface ProfileDataFormProps {
  currentPassword?: string;
}

export default class ProfileDataForm extends BaseComponent<ProfileDataFormProps> {
  static componentName: string = "ProfileDataForm";
  protected template: string = tmpl;

  protected events: EventListType = {
    submit: (e: SubmitEvent) => {
      e.preventDefault();
      // тут логика проверки данных и отправка
    },
  };
}
