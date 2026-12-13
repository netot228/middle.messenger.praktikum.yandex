export default function formValidator(form: HTMLFormElement) {
  return new Promise<FormData>((resolve, reject) => {
    if (form instanceof HTMLFormElement) {
      const passCheckingRegexp = /^(?=.*[A-Z])(?=.*\d)[A-Za-z\d!@#$%^&*_+\-=]{8,}$/;

      // мы пока не будем обрабатывать файлы потому что нет вводных и ограничений на их обработку
      // типы файлов/размер/ какие-то надо отправлять, какие-то надо сразу вставлять в листинг чата

      let passValueCheck = "";
      const invalid = Array.from(form.querySelectorAll("input")).filter(input => {
        let addedClassName = "";
        let isFieldInvalid = false;

        if (!input.validity.valid) {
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
        reject(new Error("Не все поля заполнены верно"));
      }

      const formData = new FormData(form);

      console.table([...formData.entries()]);

      resolve(formData as FormData);
    } else {
      reject(new Error("Неверно передан элемент формы"));
    }
  });
}
