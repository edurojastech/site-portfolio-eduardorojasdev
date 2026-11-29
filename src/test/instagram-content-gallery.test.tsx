import { describe, expect, it } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import InstagramContentGallery from "@/components/social-media/InstagramContentGallery";
import { eduardoInstagramContent } from "@/data/social-media";

describe("galeria de Instagram de Eduardo Rojas Tech", () => {
  it("mostra cinco posts e carrosséis com links reais, sem player", () => {
    const { container } = render(<InstagramContentGallery items={eduardoInstagramContent} />);
    const links = screen.getAllByRole("link", { name: /Abrir post no Instagram:/ });

    expect(links).toHaveLength(5);
    expect(links[0]).toHaveAttribute("href", "https://www.instagram.com/eduardorojastech/p/DfVVmmcFo0t/");
    expect(links[0]).toHaveAttribute("target", "_blank");
    expect(links[0]).toHaveAttribute("rel", "noopener noreferrer");
    expect(screen.queryByRole("link", { name: /Abrir reel no Instagram:/ })).not.toBeInTheDocument();
    expect(container.querySelector("video, iframe")).not.toBeInTheDocument();
  });

  it("alterna para o único Reel cadastrado e abre o vídeo original em nova aba", async () => {
    const { container } = render(<InstagramContentGallery items={eduardoInstagramContent} />);
    fireEvent.click(screen.getByRole("radio", { name: "Reels" }));

    const reel = await screen.findByRole("link", { name: /Abrir reel no Instagram:/ });
    expect(reel).toHaveAttribute("href", "https://www.instagram.com/eduardorojastech/reel/DfHoSfjP6s3/");
    expect(reel).toHaveAttribute("target", "_blank");
    await waitFor(() => expect(screen.queryByRole("link", { name: /Abrir post no Instagram:/ })).not.toBeInTheDocument());
    expect(container.querySelector("video, iframe")).not.toBeInTheDocument();
  });
});
