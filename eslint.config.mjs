import powerbiVisualsConfigs from "eslint-plugin-powerbi-visuals";
import path from "path";

export default [
    powerbiVisualsConfigs.configs.recommended,
    {
       languageOptions: {
        parserOptions: {
        project: "./tsconfig.json",
        tsconfigRootDir: path.resolve()
      },
    },
        ignores: ["node_modules/**", "dist/**", ".vscode/**"],
    },
];