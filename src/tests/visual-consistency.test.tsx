import { fireEvent, render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { IconFolder } from "@/components/technology/components/IconFolder";
import ProjectFolders from "@/components/featured-works/components/project-folders";
import { caseStudies } from "@/lib/caseStudies";
import Polaroid from "@/utilities/Polaroid";
import Smiley from "@/utilities/Smiley";
import Sticky from "@/utilities/Sticky";

vi.mock("@/utilities/Cover", () => ({ default: () => null }));

const image = {
  src: "/placeholder.png",
  width: 100,
  height: 100,
  blurDataURL: "data:image/png;base64,AA==",
};

describe("visual consistency", () => {
  it("anchors polaroid tape to opposite top corners", () => {
    const { container } = render(<Polaroid src={image} alt="Test portrait" />);
    const [leftTape, rightTape] = container.querySelectorAll<HTMLSpanElement>(".ca-tape-strip");

    expect(leftTape.classList.contains("absolute")).toBe(true);
    expect(rightTape.classList.contains("absolute")).toBe(true);
    expect(leftTape.querySelector(".ca-tape-strip__surface")?.classList.contains("relative")).toBe(true);
    expect(leftTape.style.left).toBe("-16px");
    expect(leftTape.style.right).toBe("");
    expect(leftTape.style.top).toBe("-12px");
    expect(rightTape.style.left).toBe("");
    expect(rightTape.style.right).toBe("-16px");
    expect(rightTape.style.top).toBe("-12px");
  });

  it("keeps both sticky-note tape strips attached to the note", () => {
    const { container } = render(<Sticky tape>Boost note</Sticky>);
    const tapes = container.querySelectorAll(".ca-tape-strip");

    expect(tapes).toHaveLength(2);
    expect(tapes[0].classList.contains("absolute")).toBe(true);
    expect(tapes[1].classList.contains("absolute")).toBe(true);
  });

  it("keeps the taped project folders in a window-sticky stack", () => {
    const { container } = render(<ProjectFolders />);

    expect(container.querySelector(".scroll-stack--window")).not.toBeNull();
    expect(container.querySelectorAll(".scroll-stack__slot")).toHaveLength(caseStudies.length);
    expect(container.querySelectorAll(".ca-tape-strip")).toHaveLength(caseStudies.length * 2);
  });

  it("keeps technology chips and neighboring icons untinted on hover", () => {
    const { container } = render(
      <IconFolder
        title="Frontend"
        tags={["React", "TypeScript"]}
        icons={[
          { src: image, label: "React" },
          { src: image, label: "TypeScript" },
        ]}
      />,
    );
    const [hoveredIcon, neighboringIcon] = container.querySelectorAll<HTMLDivElement>(".pointer-events-auto");
    const [reactTag] = container.querySelectorAll<HTMLLIElement>("li");
    const originalBorder = reactTag.style.borderColor;
    const originalColor = reactTag.style.color;

    fireEvent.pointerEnter(hoveredIcon, { pointerType: "mouse" });

    expect(hoveredIcon.style.transform).toContain("translateY(-26px)");
    expect(neighboringIcon.style.transform).toBe("scale(0.96)");
    expect(neighboringIcon.getAttribute("style")).not.toContain("saturate");
    expect(reactTag.style.borderColor).toBe(originalBorder);
    expect(reactTag.style.color).toBe(originalColor);
  });

  it("moves and blinks the smiley's eyes as the pointer moves", async () => {
    const { container } = render(<Smiley />);
    const face = container.querySelector<SVGSVGElement>("svg")!;
    const eyes = face.querySelector<SVGGElement>(":scope > g")!;
    const initialStyle = eyes.getAttribute("style");

    vi.spyOn(face, "getBoundingClientRect").mockReturnValue(new DOMRect(0, 0, 120, 120));
    fireEvent.pointerMove(face, { pointerType: "mouse", clientX: 120, clientY: 120 });

    await vi.waitFor(() => expect(eyes.getAttribute("style")).not.toBe(initialStyle));
    expect(eyes.querySelector(".ca-blink")).not.toBeNull();
  });
});
