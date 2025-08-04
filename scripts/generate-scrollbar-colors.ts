import fs from "fs";
import colors from "tailwindcss/colors";

const FILE_PATH = "./src/styles/scrollbar-colors.css";

const thumbPrefix = ".scrollbar-thumb-";
const trackPrefix = ".scrollbar-track-";
const buttonPrefix = ".scrollbar-button-";
const cornerPrefix = ".scrollbar-corner-";

function isColorObject(color: unknown): color is Record<string, string> {
  return typeof color === "object" && color !== null && !Array.isArray(color);
}

function generateClasses(
  prefix: string,
  cssVarName: string,
  colorKey: string,
  colorShades: Record<string, string>
): string[] {
  return Object.entries(colorShades)
    .filter(([shade]) => /^\d+$/.test(shade))
    .map(([shade, value]) => {
      return `${prefix}${colorKey}-${shade} { --${cssVarName}: ${value}; }`;
    });
}

const output: string[] = [
  "@layer utilities {",
  "  /* Generated scrollbar color classes */",
];

Object.entries(colors).forEach(([colorKey, colorVal]) => {
  if (!isColorObject(colorVal)) return;

  output.push(
    ...generateClasses(
      thumbPrefix,
      "scrollbar-thumb-color",
      colorKey,
      colorVal
    ),
    ...generateClasses(
      trackPrefix,
      "scrollbar-track-color",
      colorKey,
      colorVal
    ),
    ...generateClasses(
      buttonPrefix,
      "scrollbar-button-color",
      colorKey,
      colorVal
    ),
    ...generateClasses(
      cornerPrefix,
      "scrollbar-corner-color",
      colorKey,
      colorVal
    )
  );
});

output.push("}");

fs.writeFileSync(FILE_PATH, output.join("\n"));
console.log("✅ Scrollbar utility classes written to scrollbar-utilities.css");
