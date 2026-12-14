import Input from "../input";
import tmpl from "../input.hbs?raw";

export default class InputPhone extends Input {
  static componentName: string = "InputPhone";
  protected template: string = tmpl;

  onMount() {
    // console.log("InputPhone mounted");
  }

  // pattern +7 (987) 133-45-45
  private phoneValidation(value: string): string {
    let numerals = value.replace(/[^\d]/g, "");

    if (numerals[0] == "7" || numerals[0] == "8") {
      numerals = numerals.replace(/^[78]/, "");
    }

    numerals = numerals.slice(0, 10);

    const code = numerals.slice(0, 3);
    let outValue = "+7 (" + code;

    if (numerals.length > 3) {
      const phonePart1 = numerals.slice(3, 6);
      outValue = outValue + ") " + phonePart1;
    }
    if (numerals.length > 6) {
      const phonePart2 = numerals.slice(6, 8);
      outValue = outValue + "-" + phonePart2;
    }
    if (numerals.length > 8) {
      const phonePart3 = numerals.slice(8, 10);
      outValue = outValue + "-" + phonePart3;
    }
    return outValue;
  }

  protected events = {
    input: (e: InputEvent) => {
      const input = e.target as HTMLInputElement;
      const cleanedValue = this.phoneValidation(input.value);

      input.value = cleanedValue;
    },
    focusout: (e: FocusEvent) => {
      // вместо blur
      const input = e.target as HTMLInputElement;
      if (!input.validity.valid) {
        const parent = input.parentElement as HTMLDivElement;
        parent.classList.add("alarm");
        setTimeout(() => {
          parent.classList.remove("alarm");
        }, 1500);
      }
    },
  };
}
