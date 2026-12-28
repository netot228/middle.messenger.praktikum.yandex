import "./core/registration";
import "./styles/common.scss";

import { renderPage404 } from "./pages/404/404";
import { renderPage5xx } from "./pages/5xx/5xx";

import { renderRegistration } from "./pages/registration/registration";
import { renderLogin } from "./pages/login/login";
import { renderChat } from "./pages/chat/chat";
import { renderProfile } from "./pages/profile/profile";

import renderMenu from "./components/ui/tmp-navigation/tmp-navigation";

const app = document.getElementById("app");
if (!app) {
  throw new Error('Проверь структуру index.html, в нем должен быть элемент с id="app"');
}

// временная замена роутинга ибо пока до этого не дошли
function routeByParams(root: HTMLElement) {
  const searchParams = new URLSearchParams(window.location.hash.replace("#", ""));

  const page = searchParams.get("page");

  switch (page) {
    case "login":
      root.replaceChildren(renderLogin());
      break;
    case "registration":
      root.replaceChildren(renderRegistration());
      break;
    case "chat":
      root.replaceChildren(renderChat());
      break;
    case "profile":
      root.replaceChildren(renderProfile());
      break;
    case "404":
      root.replaceChildren(renderPage404());
      break;
    case "5xx":
      root.replaceChildren(renderPage5xx());
      break;
    default:
      root.replaceChildren(renderLogin());
  }

  root.append(renderMenu());
}

routeByParams(app);

window.addEventListener("hashchange", e => {
  e.preventDefault();
  routeByParams(app);
});
