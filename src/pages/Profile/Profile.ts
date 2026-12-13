import "./Profile.scss";
import BaseComponent, { type ComponentProps } from "../../core/BaseComponent";
import type { EventListType } from "../../types/eventTypes";
import tmpl from "./Profile.hbs?raw";

export interface ProfileProps {
  id: string;
  email: string;
  login: string;
  display_name: string;
  first_name: string;
  second_name?: string;
  phone?: string; // надо заменить на number и добавить форматирование значения на выводе
  avatar?: string;
  currentPassword?: string;
}

// tmp profileData
const profileData: ProfileProps = {
  id: "121313",
  email: "eric.cartman@gmail.com",
  login: "Cartman",
  display_name: "Eric Theodore Cartman",
  first_name: "Eric",
  second_name: "Cartman",
  phone: "+7 (977) 123-45-67",
  avatar: "/img/tmp_avatars/profile.jpg",
  currentPassword: "123456798Aqwert",
};

export default class Profile extends BaseComponent<ProfileProps> {
  static componentName: string = "Profile";
  protected template: string = tmpl;

  private profileEl: HTMLDivElement | null = null;
  private ProfileAvatarForm: HTMLFormElement | null = null;
  private ProfileDataForm: HTMLFormElement | null = null;
  // private ProfilePasswordForm: HTMLFormElement | null = null;

  private editAvatarBtn: HTMLButtonElement | null = null;
  private modalChangeAvatar: HTMLDivElement | null = null;
  private modalCloseArea: HTMLDivElement | null = null;

  constructor(props: ComponentProps<ProfileProps>) {
    super(props);
  }

  private toggledAvatarModal = () => {
    // if (this.modalChangeAvatar?.classList.contains("show")) {
    //   this.modalChangeAvatar?.classList.remove("show");
    // } else {
    //   this.modalChangeAvatar?.classList.add("show");
    // }
    this.modalChangeAvatar?.classList.toggle("show");
  };

  protected onMount(): void {
    this.profileEl = this.getElement() as HTMLDivElement;
    this.ProfileAvatarForm = this.childRefs.ProfileAvatarForm.getElement() as HTMLFormElement;
    this.ProfileDataForm = this.childRefs.ProfileDataForm.getElement() as HTMLFormElement;
    // this.ProfilePasswordForm = this.childRefs.ProfilePasswordForm.getElement() as HTMLFormElement;

    this.editAvatarBtn = this.ProfileAvatarForm.querySelector(".photo-change-btn");
    this.modalChangeAvatar = this.ProfileAvatarForm.querySelector(".photo-modal");
    this.modalCloseArea = this.ProfileAvatarForm.querySelector(".photo-modal .modal-curtain");

    if (this.profileEl) {
      const searchParams = new URLSearchParams(window.location.hash.replace("#", ""));

      if (searchParams.has("edit")) {
        this.profileEl.classList.add("form-edit");

        if (this.ProfileDataForm) {
          this.ProfileDataForm.querySelectorAll<HTMLInputElement>(".input-field").forEach(
            (input, i) => {
              input.classList.add("editable");
              input.removeAttribute("disabled");
              if (i == 0) {
                requestAnimationFrame(() => input.focus());
              }
            }
          );
        }
      } else if (searchParams.has("change_pass")) {
        this.profileEl.classList.add("form-change-pass");
      }
    }
    if (this.editAvatarBtn) {
      this.editAvatarBtn.addEventListener("click", this.toggledAvatarModal);
    }
    if (this.modalCloseArea) {
      this.modalCloseArea.addEventListener("click", this.toggledAvatarModal);
    }
  }
  protected onDestroy(): void {
    this.editAvatarBtn?.removeEventListener("click", this.toggledAvatarModal);
    this.modalCloseArea?.removeEventListener("click", this.toggledAvatarModal);
  }
  protected events: EventListType = {
    submit: (e: SubmitEvent) => {
      e.preventDefault();
      // тут логика проверки данных и отправка
      const form = e.target as HTMLFormElement;

      // мы пока не будем обрабатывать файлы

      // проверяем пароли
      /**
       * требование к паролю
       * 1 заглавная буква (?=.*[A-Z])
       * 1 цифра (?=.*\d)
       * допустимы буквы латинского алфавита и спецсимволы
       * !@#$%^&*_+\-=
       * итого
       */
      const passCheckingRegexp = /^(?=.*[A-Z])(?=.*\d)[A-Za-z\d!@#$%^&*_+\-=]{8,}$/;
      let passValueCheck = "";
      const invalid = Array.from(form.querySelectorAll("input")).filter(input => {
        let addedClassName = "";
        let isFieldInvalid = false;
        if (!input.validity.valid) {
          console.dir(input);
          isFieldInvalid = true;
          addedClassName = input.value === "" ? "notice" : "error";
        }

        if (input.name == "password") {
          if (!input.value.match(passCheckingRegexp)) {
            addedClassName = "error";
            isFieldInvalid = true;
          } else {
            passValueCheck = input.value;
          }
        }
        if (input.name == "password_confirm" && passValueCheck != "") {
          if (input.value !== passValueCheck) {
            addedClassName = "error";
            isFieldInvalid = true;
          }
        }
        if (isFieldInvalid) {
          const parent = input.parentElement as HTMLDivElement;
          parent.classList.add(addedClassName);

          setTimeout(() => {
            parent.classList.remove(addedClassName);
          }, 1500);
        }

        return isFieldInvalid;
      });

      if (invalid.length) {
        console.error(invalid);
        return;
      }

      const formData = new FormData(form);
      console.log("данные изменены");
      console.table([...formData.entries()]);

      // вот так пока я делать не могу, ибо у меня жестко зашиты данные из const profileData и при перерендере
      // window.location.href - вызывается renderProfile() с new Profile(profileData)
      this.setProps({ ...Object.fromEntries(formData.entries()) });
      // здесь какая-то логика отправки сообщения и обновления пропсов у родителя

      window.location.href = "/#page=profile";
    },
  };
}

export function renderProfile() {
  return new Profile(profileData).getElement();
}
