import { MAX_PIXELS, MAX_SIDE, OUTPUT_DPI } from "./constants";
import type { CanvasSize } from "../../domain/types";

export interface ExactPixelSize {
  width: number;
  height: number;
}

export function resolveCanvasSize(
  widthInches: number,
  heightInches: number,
  exactPixelSize?: ExactPixelSize,
): CanvasSize {
  const exactWidth = Number(exactPixelSize?.width);
  const exactHeight = Number(exactPixelSize?.height);
  const hasExactPixelSize =
    Number.isFinite(exactWidth) &&
    exactWidth > 0 &&
    Number.isFinite(exactHeight) &&
    exactHeight > 0;

  const requestedWidth = hasExactPixelSize
    ? Math.round(exactWidth)
    : Math.max(600, Math.round(widthInches * OUTPUT_DPI));
  const requestedHeight = hasExactPixelSize
    ? Math.round(exactHeight)
    : Math.max(600, Math.round(heightInches * OUTPUT_DPI));

  if (hasExactPixelSize) {
    return {
      width: requestedWidth,
      height: requestedHeight,
      requestedWidth,
      requestedHeight,
      downscaleFactor: 1,
    };
  }

  const totalPixels = requestedWidth * requestedHeight;

  const areaFactor =
    totalPixels > MAX_PIXELS ? Math.sqrt(MAX_PIXELS / totalPixels) : 1;
  const sideFactor =
    Math.max(requestedWidth, requestedHeight) > MAX_SIDE
      ? MAX_SIDE / Math.max(requestedWidth, requestedHeight)
      : 1;

  const factor = Math.min(areaFactor, sideFactor, 1);
  const width = Math.max(600, Math.round(requestedWidth * factor));
  const height = Math.max(600, Math.round(requestedHeight * factor));

  return {
    width,
    height,
    requestedWidth,
    requestedHeight,
    downscaleFactor: factor,
  };
}
