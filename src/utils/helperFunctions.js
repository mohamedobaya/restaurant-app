import burgerIcon from "../assets/icons/burgerIcon.png";
import friesIcon from "../assets/icons/friesIcon.png";
import sodaIcon from "../assets/icons/sodaIcon.png";
import pizzaIcon from "../assets/icons/pizza.png";
import pastaIcon from "../assets/icons/spaghetti.png";
import noodlesIcon from "../assets/icons/noodle.png";
import sushiIcon from "../assets/icons/sushi.png";

export const getImgSrc = (name) => {
  switch (name) {
    case "Burger":
      return burgerIcon;
    case "Fries":
      return friesIcon;
    case "Soda":
      return sodaIcon;
    case "Pizza":
      return pizzaIcon;
    case "Pasta":
      return pastaIcon;
    case "Noodles":
      return noodlesIcon;
    case "Sushi":
      return sushiIcon;
    default:
      return burgerIcon;
  }
};

export const numToArray = (num) =>
  Array(num)
    .fill(0)
    .map((_, i) => i + 1);
