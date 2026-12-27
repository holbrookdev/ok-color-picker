import { Color, contrastRatioW3C } from "../src/utils/color";

const black: Color = [0, 0, 0, 1];
const white: Color = [255, 255, 255, 1];

if (contrastRatioW3C(white, white) !== 1) {
  throw new Error("Identical colors should have a contrast ratio of 1");
}

if (
  contrastRatioW3C(black, white) !== 21 ||
  contrastRatioW3C(white, black) !== 21
) {
  throw new Error("Black and white should have a contrast ratio of 21 in either order");
}
