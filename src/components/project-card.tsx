import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { tintChip } from "@/lib/tint";
import { ArrowUpRightIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Markdown from "react-markdown";

interface Props {
  title: string;
  href?: string;
  description: string;
  dates: string;
  tags: readonly string[];
  link?: string;
  image?: string;
  video?: string;
  links?: readonly {
    icon: React.ReactNode;
    type: string;
    href: string;
  }[];
  className?: string;
}

export function ProjectCard({
  title,
  href,
  description,
  dates,
  tags,
  link,
  image,
  video,
  links,
  className,
}: Props) {
  const hasMedia = Boolean(video || image);
  return (
    <Card
      className={
        "group relative tint-surface tint-surface-hover flex h-full flex-col overflow-hidden rounded-2xl"
      }
    >
      {/* soft glow that blooms from the top on hover */}
      <div className="pointer-events-none absolute inset-x-0 -top-24 z-0 mx-auto h-48 w-3/4 rounded-full bg-indigo-400/0 blur-3xl transition-all duration-500 group-hover:bg-indigo-400/20 dark:group-hover:bg-indigo-500/15" />

      {hasMedia && (
        <Link
          href={href || "#"}
          className={cn(
            "relative z-10 m-2 mb-0 block cursor-pointer overflow-hidden rounded-xl border border-indigo-100/80 shadow-[0_6px_20px_-12px_rgba(79,70,229,.45)] dark:border-indigo-900/50 dark:shadow-[0_6px_24px_-12px_rgba(129,140,248,.5)]",
            className
          )}
        >
          {video && (
            <video
              src={video}
              autoPlay
              loop
              muted
              playsInline
              className="pointer-events-none mx-auto h-40 w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]" // needed because random black line at bottom of video
            />
          )}
          {image && (
            <Image
              src={image}
              alt={title}
              width={500}
              height={300}
              className="h-40 w-full overflow-hidden object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
          )}
          {/* indigo wash over the preview */}
          <div className="pointer-events-none absolute inset-0 rounded-xl opacity-0 shadow-[inset_0_0_40px_-6px_rgba(79,70,229,.55)] transition-opacity duration-500 group-hover:opacity-100" />
        </Link>
      )}

      <CardHeader className="relative z-10 px-3 pt-3">
        <div className="space-y-1.5">
          <div className="flex items-start justify-between gap-2">
            <CardTitle className="text-base">
              {title}
            </CardTitle>
            <ArrowUpRightIcon className="mt-0.5 size-4 shrink-0 -translate-x-1 translate-y-1 text-muted-foreground opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100" />
          </div>
          <time className="block font-sans text-xs text-muted-foreground">{dates}</time>
          <div className="hidden font-sans text-xs underline print:visible">
            {link?.replace("https://", "").replace("www.", "").replace("/", "")}
          </div>
          <Markdown className="prose max-w-full text-pretty font-sans text-xs text-muted-foreground dark:prose-invert">
            {description}
          </Markdown>
        </div>
      </CardHeader>
      <CardContent className="relative z-10 flex flex-col px-3">
        {tags && tags.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1">
            {tags?.map((tag) => (
              <Badge
                className={cn(tintChip, "px-1.5 py-0 text-[10px]")}
                variant="secondary"
                key={tag}
              >
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </CardContent>
      <CardFooter className="relative z-10 mt-auto px-3 pb-3 pt-3">
        {links && links.length > 0 && (
          <div className="flex w-full flex-row flex-wrap items-start gap-1.5 border-t border-dashed border-indigo-100 pt-3 dark:border-indigo-900/50">
            {links?.map((link, idx) => (
              <Link href={link?.href} key={idx} target="_blank">
                <Badge
                  key={idx}
                  className="flex gap-1.5 rounded-full px-2.5 py-1 text-[10px] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_6px_18px_-6px_rgba(79,70,229,.75)] dark:hover:shadow-[0_6px_20px_-6px_rgba(129,140,248,.8)]"
                >
                  {link.icon}
                  {link.type}
                </Badge>
              </Link>
            ))}
          </div>
        )}
      </CardFooter>
    </Card>
  );
}
