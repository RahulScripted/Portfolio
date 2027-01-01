import { fireEvent, render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { IconFolder } from "@/components/technology/components/IconFolder";
import ProjectFolders from "@/components/featured-works/components/project-folders";
import { featuredProjects } from "@/components/featured-works/components/project-folders/data/projects";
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
    const slots = container.querySelectorAll<HTMLElement>(".stacking-card__slot");
    const tabs = container.querySelectorAll<HTMLElement>(".project-folder-tab");
    const projectLinks = container.querySelectorAll<HTMLAnchorElement>(".project-folder-card a");

    expect(slots).toHaveLength(featuredProjects.length);
    expect(slots[0].className).toContain("sticky");
    expect(slots[0].style.zIndex).toBe("1");
    expect(slots[1].style.zIndex).toBe("2");
    expect(slots[2].style.zIndex).toBe("3");
    expect(slots[3].style.zIndex).toBe("4");
    expect(tabs[0].style.marginLeft).toBe("0%");
    expect(tabs[1].style.marginLeft).toBe("21%");
    expect(container.querySelectorAll(".ca-tape-strip")).toHaveLength(featuredProjects.length * 2);
    expect(container.querySelector(".ca-tape-strip")?.classList.contains("h-10")).toBe(true);
    expect(container.querySelector(".ca-tape-strip")?.classList.contains("w-24")).toBe(true);
    expect(container.querySelector(".ca-tape-strip")?.classList.contains("-left-3")).toBe(true);
    expect(container.querySelectorAll(".ca-tape-strip")[1].classList.contains("-right-3")).toBe(true);
    expect(container.textContent).toContain("Imagify");
    expect(container.textContent).toContain("Krikbuzz");
    expect(container.textContent).toContain("Hearthly");
    expect(container.textContent).toContain("Kinara & Lehar");
    expect(container.textContent).not.toContain("Template Manager");
    expect(Array.from(projectLinks, (link) => link.getAttribute("href"))).toEqual(featuredProjects.map(({ href }) => href));
    expect(projectLinks[2].target).toBe("_blank");
    expect(projectLinks[2].rel).toBe("noopener noreferrer");
  });

  it("highlights the hovered technology without tinting neighboring icons", () => {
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
    const [hoveredIcon, neighboringIcon] = container.querySelectorAll<HTMLButtonElement>(".pointer-events-auto");
    const [reactTag] = container.querySelectorAll<HTMLLIElement>("li");
    const originalColor = reactTag.style.color;

    fireEvent.pointerEnter(hoveredIcon, { pointerType: "mouse" });

    expect(hoveredIcon.style.transform).toContain("translateY(-26px)");
    expect(neighboringIcon.style.transform).toBe("scale(0.96)");
    expect(neighboringIcon.getAttribute("style")).not.toContain("saturate");
    expect(container.querySelector('button[aria-label*="icons"]')).toBeNull();
    expect(container.querySelector('[role="status"]')?.textContent).toBe("React");
    expect(reactTag.style.color).not.toBe(originalColor);
    expect(reactTag.style.transform).toBe("translateY(-1px)");

    fireEvent.pointerEnter(neighboringIcon, { pointerType: "mouse" });
    expect(container.querySelector('[role="status"]')?.textContent).toBe("TypeScript");
    fireEvent.pointerLeave(neighboringIcon, { pointerType: "mouse" });
    expect(container.querySelector('[role="status"]')).toBeNull();

    fireEvent.focus(hoveredIcon);
    expect(container.querySelector('[role="status"]')?.textContent).toBe("React");
    fireEvent.blur(hoveredIcon);
    expect(container.querySelector('[role="status"]')).toBeNull();
  });

  it("highlights an icon when its technology chip is hovered", () => {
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
    const [reactIcon, typescriptIcon] = container.querySelectorAll<HTMLButtonElement>(".pointer-events-auto");
    const [, typescriptTag] = container.querySelectorAll<HTMLLIElement>("li");

    fireEvent.pointerEnter(typescriptTag, { pointerType: "mouse" });

    expect(typescriptIcon.style.transform).toContain("translateY(-26px)");
    expect(reactIcon.style.transform).toBe("scale(0.96)");
    expect(typescriptTag.style.transform).toBe("translateY(-1px)");
    expect(container.querySelector('[role="status"]')?.textContent).toBe("TypeScript");

    fireEvent.pointerLeave(typescriptTag, { pointerType: "mouse" });
    expect(container.querySelector('[role="status"]')).toBeNull();
  });

  it("selects a technology on click and shows one matching status pill", () => {
    const { container, getByRole } = render(
      <IconFolder
        title="Frontend"
        tags={["React", "TypeScript"]}
        icons={[
          { src: image, label: "React" },
          { src: image, label: "TypeScript" },
        ]}
      />,
    );
    const reactButton = getByRole("button", { name: "React" });
    const typescriptButton = getByRole("button", { name: "TypeScript" });

    fireEvent.click(reactButton);
    expect(reactButton.getAttribute("aria-pressed")).toBe("true");
    expect(container.querySelectorAll('[role="status"]')).toHaveLength(1);
    expect(container.querySelector('[role="status"]')?.textContent).toBe("React");

    fireEvent.click(typescriptButton);
    expect(reactButton.getAttribute("aria-pressed")).toBe("false");
    expect(typescriptButton.getAttribute("aria-pressed")).toBe("true");
    expect(container.querySelector('[role="status"]')?.textContent).toBe("TypeScript");

    fireEvent.click(typescriptButton);
    expect(container.querySelector('[role="status"]')).toBeNull();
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
