import "styled-components";
import { theme, lightFooterTheme } from "./theme";

type AppTheme = typeof theme;
type FooterTheme = typeof lightFooterTheme;

declare module "styled-components" {
  export interface DefaultTheme extends Partial<AppTheme>, Partial<FooterTheme> {
    colors?: AppTheme["colors"];
    spacing?: AppTheme["spacing"];
    radii?: AppTheme["radii"];
    shadows?: AppTheme["shadows"];
    typography?: AppTheme["typography"];
    container?: AppTheme["container"];
    navbar?: AppTheme["navbar"];
    button?: AppTheme["button"];
    card?: AppTheme["card"];
    footer?: AppTheme["footer"];
  }
}
