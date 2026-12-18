import type {
  ColorName,
  Gradation,
  Oklch,
  MinolithCssVariables,
  SemanticColorName,
} from "react-minolith";

const colorChromaGray = 0.02;
const colorChromaColorful = 0.18;
// 輝度の下限
const colorLightness05 = 18;
// 輝度の上限
const colorLightness95 = 98;

const colorInformation = {
  gray: {
    name: "gray",
    hue: 260,
    chroma: colorChromaGray,
  },
  red: {
    name: "red",
    hue: 0,
    chroma: colorChromaColorful,
  },
  coral: {
    name: "coral",
    hue: 25,
    chroma: colorChromaColorful,
  },
  orange: {
    name: "orange",
    hue: 50,
    chroma: colorChromaColorful,
  },
  yellow: {
    name: "yellow",
    hue: 100,
    chroma: colorChromaColorful,
  },
  lime: {
    name: "lime",
    hue: 115,
    chroma: colorChromaColorful,
  },
  green: {
    name: "green",
    hue: 130,
    chroma: colorChromaColorful,
  },
  cyan: {
    name: "cyan",
    hue: 210,
    chroma: colorChromaColorful,
  },
  blue: {
    name: "blue",
    hue: 260,
    chroma: colorChromaColorful,
  },
  violet: {
    name: "violet",
    hue: 290,
    chroma: colorChromaColorful,
  },
  magenta: {
    name: "magenta",
    hue: 310,
    chroma: colorChromaColorful,
  },
};

function getLightness(gradation: number) {
  const offset = (colorLightness95 - colorLightness05) / 18;
  const i = (gradation - 5) / 5;
  return colorLightness05 + (i * offset);
}

const lightness: { [key: number]: number } = {
  95: getLightness(95),
  90: getLightness(90),
  85: getLightness(85),
  80: getLightness(80),
  75: getLightness(75),
  70: getLightness(70),
  65: getLightness(65),
  60: getLightness(60),
  55: getLightness(55),
  50: getLightness(50),
  45: getLightness(45),
  40: getLightness(40),
  35: getLightness(35),
  30: getLightness(30),
  25: getLightness(25),
  20: getLightness(20),
  15: getLightness(15),
  10: getLightness(10),
  5: getLightness(5),
};

function getColorVar(color: {
  name: string;
  hue: number;
  chroma: number;
}): Gradation {
  let colorVar: Gradation = {};
  for (let i = 1; i <= 19; i++) {
    const gradation = i * 5;

    const oklch: Oklch = {
      hue: color.hue,
      lightness: lightness[gradation],
      chroma: color.chroma,
    };
    colorVar = Object.assign(colorVar, {
      [gradation]: oklch,
    });
  }

  return colorVar;
}

function genMinolithCssVariables(): MinolithCssVariables<
  ColorName | SemanticColorName
> {
  return {
    color: {
      gray: getColorVar(colorInformation.gray),
      red: getColorVar(colorInformation.red),
      coral: getColorVar(colorInformation.coral),
      orange: getColorVar(colorInformation.orange),
      yellow: getColorVar(colorInformation.yellow),
      lime: getColorVar(colorInformation.lime),
      green: getColorVar(colorInformation.green),
      cyan: getColorVar(colorInformation.cyan),
      blue: getColorVar(colorInformation.blue),
      violet: getColorVar(colorInformation.violet),
      magenta: getColorVar(colorInformation.magenta),
    },
    typography: {
      fontFamily: {
        main: "var(--font-family--noto-serif-jp)",
        heading: "var(--font-family--zen-antique-soft)",
      },
    },
  };
}

const minolithCssVariables = genMinolithCssVariables();

const minolithConfig = {
  minolithCssVariables,
};

export default minolithConfig;
