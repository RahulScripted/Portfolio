import { fireEvent, render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { IconFolder } from "@/components/technology/components/IconFolder";
import Polaroid from "@/utilities/Polaroid";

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
    expect(leftTape.style.left).toBe("-16px");
    expect(leftTape.style.right).toBe("");
    expect(leftTape.style.top).toBe("-12px");
    expect(rightTape.style.left).toBe("");
    expect(rightTape.style.right).toBe("-16px");
    expect(rightTape.style.top).toBe("-12px");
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
});
