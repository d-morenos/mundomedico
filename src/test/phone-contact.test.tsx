import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import FooterSection from "@/components/FooterSection";

describe("Contacto por teléfono", () => {
  it("usa la llamada telefónica al tocar el número, el título o el icono", () => {
    render(<FooterSection />);
    const link = screen.getByRole("link", { name: "Llamar al 9 6334 3550" });
    const destinations: string[] = [];
    link.addEventListener("click", (event) => {
      event.preventDefault();
      destinations.push(link.getAttribute("href")!);
    });

    fireEvent.click(screen.getByText("9 6334 3550"));
    fireEvent.click(screen.getByText("Teléfono"));
    fireEvent.click(link.querySelector("svg")!);

    expect(destinations).toEqual([
      "tel:963343550",
      "tel:963343550",
      "tel:963343550",
    ]);
    expect(link).not.toHaveAttribute("target", "_blank");
  });
});