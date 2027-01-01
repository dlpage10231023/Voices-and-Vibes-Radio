import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import OptionalBackdrop from "./OptionalBackdrop";

afterEach(cleanup);

describe("optional owner backdrops", () => {
  it("keeps a missing image invisible so the card background remains", () => {
    const { container } = render(<OptionalBackdrop image="/backgrounds/healing-stories.jpg" />);
    const image = container.querySelector("img")!;
    expect(image.className).toContain("opacity-0");
    fireEvent.error(image);
    expect(image.className).toContain("opacity-0");
    fireEvent.load(image);
    expect(image.className).toContain("opacity-80");
  });

  it("retains the loaded still when Saturday's video fails", () => {
    const { container } = render(<OptionalBackdrop image="/backgrounds/soul-saturday-still.jpg" video="/backgrounds/soul-saturday-loop.mp4" />);
    const image = container.querySelector("img")!;
    const video = container.querySelector("video")!;
    fireEvent.load(image);
    fireEvent.loadedData(video);
    expect(video.className).toContain("opacity-80");
    fireEvent.error(video);
    expect(video.className).toContain("opacity-0");
    expect(image.className).toContain("opacity-80");
    expect(video.muted).toBe(true);
    expect(video.autoplay).toBe(true);
    expect(video.loop).toBe(true);
    expect(video.playsInline).toBe(true);
  });
});
