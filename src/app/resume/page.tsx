import { Button } from "@/components/ui/button";
import { Download, ExternalLink } from "lucide-react";
import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";

const BLUR_FADE_DELAY = 0.04;
const RESUME_PDF = "/Olibhia_Ghosh_Resume.pdf";

const Resume = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <header className="mb-8 text-center flex flex-col items-center">
          <BlurFadeText
            delay={BLUR_FADE_DELAY}
            className="mb-3 text-4xl lg:text-5xl font-bold tracking-tight text-foreground"
            yOffset={8}
            text="Resume"
          />
          <BlurFadeText
            delay={BLUR_FADE_DELAY * 2}
            className="mb-5 text-lg text-muted-foreground"
            text="Preview it below or grab a copy for later."
          />
          <BlurFade delay={BLUR_FADE_DELAY * 3}>
            <div className="flex flex-wrap items-center justify-center gap-2">
              <Button asChild className="gap-2">
                <a href={RESUME_PDF} download="Olibhia_Ghosh_Resume.pdf">
                  <Download className="h-4 w-4" />
                  Download PDF
                </a>
              </Button>
              <Button asChild variant="outline" className="gap-2">
                <a href={RESUME_PDF} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-4 w-4" />
                  Open in new tab
                </a>
              </Button>
            </div>
          </BlurFade>
        </header>

        {/* Preview */}
        <BlurFade delay={BLUR_FADE_DELAY * 4}>
          <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
            <object
              data={`${RESUME_PDF}#view=FitH`}
              type="application/pdf"
              className="h-[80vh] w-full"
              aria-label="Resume preview"
            >
              {/* Shown where the browser can't render PDFs inline (most mobile browsers) */}
              <div className="flex h-60 flex-col items-center justify-center gap-3 p-6 text-center text-sm text-muted-foreground">
                <p>Your browser can&apos;t show the preview here.</p>
                <a
                  href={RESUME_PDF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground hover:underline inline-flex items-center gap-1"
                >
                  Open the PDF <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </object>
          </div>
        </BlurFade>
      </div>
    </div>
  );
};

export default Resume;
