import { Composition } from "remotion";
import { Promo, promoLength } from "./Promo";
import { DARK, LIGHT } from "./timeline";

export const Root = () => (
  <>
    <Composition id="Promo" component={Promo} durationInFrames={promoLength()} fps={60} width={1920} height={1080} />
    <Composition id="Dark" component={Promo} defaultProps={{ only: DARK }} durationInFrames={promoLength(DARK)} fps={60} width={1920} height={1080} />
    <Composition id="Light" component={Promo} defaultProps={{ only: LIGHT }} durationInFrames={promoLength(LIGHT)} fps={60} width={1920} height={1080} />
  </>
);
