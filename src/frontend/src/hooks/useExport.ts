import { useCallback, useRef } from "react";
import { toast } from "sonner";
import type { FormationState } from "./useFormation";

type Html2CanvasFn = (
  element: HTMLElement,
  options?: Record<string, unknown>,
) => Promise<HTMLCanvasElement>;

interface WindowWithHtml2Canvas extends Window {
  html2canvas?: Html2CanvasFn;
}

// Dynamically load html2canvas from CDN
function loadHtml2Canvas(): Promise<Html2CanvasFn> {
  return new Promise((resolve, reject) => {
    const win = window as WindowWithHtml2Canvas;
    // Check if already loaded
    if (typeof win.html2canvas === "function") {
      resolve(win.html2canvas);
      return;
    }
    const script = document.createElement("script");
    script.src =
      "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js";
    script.onload = () => {
      resolve((window as WindowWithHtml2Canvas).html2canvas as Html2CanvasFn);
    };
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

export function useExport() {
  const isLoadingRef = useRef(false);

  const saveAsImage = useCallback(
    async (
      pitchRef: React.RefObject<HTMLDivElement | null>,
      teamName: string,
      formationId: string,
    ) => {
      if (isLoadingRef.current) return;
      isLoadingRef.current = true;

      try {
        const element = pitchRef.current;
        if (!element) {
          toast.error("Pitch element not found.");
          return;
        }

        toast("Capturing image...");
        const html2canvas = await loadHtml2Canvas();
        const canvas = await html2canvas(element, {
          backgroundColor: "#111827",
          scale: 2,
          useCORS: true,
          logging: false,
          allowTaint: true,
        });

        const link = document.createElement("a");
        const safeTeamName = teamName
          .replace(/[^a-zA-Z0-9_-]/g, "-")
          .toLowerCase();
        const filename = `${safeTeamName}-${formationId}.png`;
        link.download = filename;
        link.href = canvas.toDataURL("image/png");
        link.click();

        toast.success("Image saved!");
      } catch (err) {
        console.error("Failed to save image:", err);
        toast.error("Could not save image. Please try a screenshot instead.");
      } finally {
        isLoadingRef.current = false;
      }
    },
    [],
  );

  const copyLink = useCallback(async (state: FormationState) => {
    try {
      const encoded = btoa(JSON.stringify(state));
      window.location.hash = encoded;
      const url = window.location.href;
      await navigator.clipboard.writeText(url);
      toast.success("Link copied to clipboard!");
    } catch {
      // Fallback: try using the deprecated execCommand
      try {
        const encoded = btoa(JSON.stringify(state));
        window.location.hash = encoded;
        const textArea = document.createElement("textarea");
        textArea.value = window.location.href;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand("copy");
        document.body.removeChild(textArea);
        toast.success("Link copied to clipboard!");
      } catch {
        toast.error("Failed to copy link. Please copy the URL manually.");
      }
    }
  }, []);

  return { saveAsImage, copyLink };
}
