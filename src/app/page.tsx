"use client";
import { HackathonCard } from "@/components/hackathon-card";
import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { ProjectCard } from "@/components/project-card";
import { ResumeCard } from "@/components/resume-card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Icons } from "@/components/icons";
import { SendIcon } from "lucide-react";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import { tintChip } from "@/lib/tint";
import Link from "next/link";
import { useState } from "react";
import Markdown from "react-markdown";
import axios from "axios";

const BLUR_FADE_DELAY = 0.04;

const labelClass =
  "text-[11px] font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-300";
const fieldClass =
  "h-11 w-full rounded-xl border border-indigo-100/70 bg-white/80 px-4 dark:border-white/5 dark:bg-white/5 text-sm text-foreground outline-none transition-all duration-200 ease-out placeholder:text-slate-500 dark:placeholder:text-slate-400 hover:bg-muted focus:border-border focus:bg-background focus:shadow-[0_0_0_4px_hsl(var(--muted))]";

export default function Page() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");
  const [contactFormData, setContactFormData] = useState({
    from: "",
    name: "",
    subject: "",
    content: "",
    time: Date.now(),
  });
  const handleonChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setContactFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const handleSubmit = async () => {
    console.log("Contact form: ", contactFormData);
    const data = {
      service_id: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
      template_id: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
      user_id: process.env.NEXT_PUBLIC_EMAILJS_USER_ID,
      template_params: {
        name: contactFormData.name,
        email: contactFormData.from,
        subject: contactFormData.subject,
        content: contactFormData.content,
      },
    };
    try {
      setLoading(true);
      setStatus("idle");
      const response = await axios.post(
        "https://api.emailjs.com/api/v1.0/email/send",
        data
      );
      console.log("Response from emailjs: ", response);
      if (response.status === 200) {
        setStatus("sent");
        setContactFormData({
          from: "",
          name: "",
          subject: "",
          content: "",
          time: Date.now(),
        });
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.log("Error on sending message", error);
      setStatus("error");
    } finally{
      setLoading(false);
    }
  };
  return (
    <main className="flex flex-col min-h-[100dvh] space-y-10">
      <section id="hero">
        <div className="mx-auto w-full max-w-2xl space-y-8">
          <div className="gap-2 flex justify-between">
            <div className="flex-col flex flex-1 space-y-1.5">
              <BlurFadeText
                delay={BLUR_FADE_DELAY}
                className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none"
                yOffset={8}
                text={`Hi, I'm ${DATA.name.split(" ")[0]} 👋`}
              />
              <BlurFadeText
                className="max-w-[600px] md:text-xl"
                delay={BLUR_FADE_DELAY}
                text={DATA.description}
              />
            </div>
            <BlurFade delay={BLUR_FADE_DELAY}>
              <Avatar className="size-28 border tint-ring shadow-[0_8px_30px_-10px_rgba(79,70,229,.45)]">
                <AvatarImage alt={DATA.name} src={DATA.avatarUrl} />
                <AvatarFallback>{DATA.initials}</AvatarFallback>
              </Avatar>
            </BlurFade>
          </div>
        </div>
      </section>
      
      <section id="about">
        <BlurFade delay={BLUR_FADE_DELAY * 3}>
          <h2 className="section-title">About</h2>
        </BlurFade>
        <BlurFade delay={BLUR_FADE_DELAY * 4}>
          <Markdown className="prose max-w-full text-pretty font-sans text-sm text-muted-foreground dark:prose-invert">
            {DATA.summary}
          </Markdown>
        </BlurFade>
      </section>
      <section id="work">
        <div className="flex min-h-0 flex-col gap-y-3">
          <BlurFade delay={BLUR_FADE_DELAY * 5}>
            <h2 className="section-title">Work Experience</h2>
          </BlurFade>
          {DATA.work.map((work, id) => (
            <BlurFade
              key={work.company}
              delay={BLUR_FADE_DELAY * 6 + id * 0.05}
            >
              <ResumeCard
                key={work.company}
                logoUrl={work.logoUrl}
                altText={work.company}
                title={work.company}
                subtitle={work.title}
                href={work.href}
                badges={work.badges}
                period={`${work.start} - ${work.end ?? "Present"}`}
                description={work.description}
              />
            </BlurFade>
          ))}
        </div>
      </section>
      {/* <section id="resume">
        <div className="flex min-h-0 flex-col gap-y-3">
          <BlurFade delay={BLUR_FADE_DELAY * 5}>
            <h2 className="section-title">Resume</h2>
          </BlurFade>
            <BlurFade
              key="resume-link"
              delay={BLUR_FADE_DELAY * 6  * 0.05}
            >
              <div className="text-muted-foreground bg-muted-background dark:bg-black p-2">Have a look at my Resume here: <a href="/resume" className="text-foreground font-bold hover:underline">Resume</a></div>
            </BlurFade>
        </div>
      </section> */}
      <section id="education">
        <div className="flex min-h-0 flex-col gap-y-3">
          <BlurFade delay={BLUR_FADE_DELAY * 7}>
            <h2 className="section-title">Education</h2>
          </BlurFade>
          {DATA.education.map((education, id) => (
            <BlurFade
              key={education.school}
              delay={BLUR_FADE_DELAY * 8 + id * 0.05}
            >
              <ResumeCard
                key={education.school}
                href={education.href}
                logoUrl={education.logoUrl}
                altText={education.school}
                title={education.school}
                subtitle={education.degree}
                period={`${education.start} - ${education.end}`}
              />
            </BlurFade>
          ))}
        </div>
      </section>
      <section id="skills">
        <div className="flex min-h-0 flex-col gap-y-3">
          <BlurFade delay={BLUR_FADE_DELAY * 9}>
            <h2 className="section-title">Skills</h2>
          </BlurFade>
          <div className="flex flex-wrap gap-1">
            {DATA.skills.map((skill, id) => (
              <BlurFade key={skill} delay={BLUR_FADE_DELAY * 10 + id * 0.05}>
                <Badge key={skill} className={tintChip}>{skill}</Badge>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>
      <section id="projects">
        <div className="space-y-12 w-full py-12">
          <BlurFade delay={BLUR_FADE_DELAY * 11}>
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                {/* <div className="inline-block rounded-lg bg-foreground text-background px-3 py-1 text-sm">
                  My Projects
                </div> */}
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  Check out my latest work
                </h2>
                <p className="text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  I&apos;ve worked on a variety of projects, from simple
                  websites to complex web applications. Here are a few of my
                  favorites.
                </p>
              </div>
            </div>
          </BlurFade>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 max-w-[800px] mx-auto">
            {DATA.projects.map((project, id) => (
              <BlurFade
                key={project.title}
                delay={BLUR_FADE_DELAY * 12 + id * 0.05}
              >
                <ProjectCard
                  href={project.href}
                  key={project.title}
                  title={project.title}
                  description={project.description}
                  dates={project.dates}
                  tags={project.technologies}
                  image={project.image}
                  video={project.video}
                  links={project.links}
                />
              </BlurFade>
            ))}
          </div>
        </div>
      </section>
      <section id="hackathons">
        <div className="flex min-h-0 flex-col gap-y-3">
          <BlurFade delay={BLUR_FADE_DELAY * 13}>
            <h2 className="section-title">Hackathons</h2>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 14}>
            <ul className="ml-4 divide-y divide-dashed divide-indigo-100 border-l-2 border-indigo-200/80 dark:divide-indigo-900/50 dark:border-indigo-800/60">
              {DATA.hackathons.map((project) => (
                <HackathonCard
                  key={project.title + project.dates}
                  title={project.title}
                  description={project.description}
                  location={project.location}
                  dates={project.dates}
                  image={project.image}
                  links={project.links}
                />
              ))}
            </ul>
          </BlurFade>
        </div>
      </section>
      <section id="contact">
        <div className="w-full py-12">
          <BlurFade delay={BLUR_FADE_DELAY * 16}>
            <div className="space-y-3 text-center">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                Get in Touch
              </h2>
              <p className="mx-auto max-w-[520px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Open to new opportunities and collaborations. Drop a quick note
                below or email me at{" "}
                <Link
                  href={`mailto:${DATA.contact.email}`}
                  className="font-medium text-foreground underline-offset-4 hover:underline"
                >
                  {DATA.contact.email}
                </Link>
                .
              </p>
            </div>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 17}>
            <form
              className="mx-auto mt-10 w-full max-w-lg space-y-5 rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50 via-white to-violet-50 p-5 dark:border-indigo-900/50 dark:from-indigo-950/50 dark:via-background dark:to-violet-950/40 text-left shadow-[0_1px_2px_rgba(0,0,0,.03),0_8px_32px_-12px_rgba(0,0,0,.08)] backdrop-blur-sm transition-shadow duration-300 hover:shadow-[0_1px_2px_rgba(0,0,0,.03),0_16px_48px_-16px_rgba(0,0,0,.12)] dark:shadow-[0_-20px_80px_-20px_#ffffff10_inset] sm:p-7"
              onSubmit={(e) => {
                e.preventDefault();
                handleSubmit();
              }}
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="space-y-1.5">
                  <span className={labelClass}>Name</span>
                  <input
                    type="text"
                    name="name"
                    className={fieldClass}
                    placeholder="Jane Doe"
                    value={contactFormData.name}
                    onChange={handleonChange}
                    required
                  />
                </label>
                <label className="space-y-1.5">
                  <span className={labelClass}>Email</span>
                  <input
                    type="email"
                    name="from"
                    className={fieldClass}
                    placeholder="you@domain.com"
                    value={contactFormData.from}
                    onChange={handleonChange}
                    required
                  />
                </label>
              </div>
              <label className="block space-y-1.5">
                <span className={labelClass}>Subject</span>
                <input
                  type="text"
                  name="subject"
                  className={fieldClass}
                  placeholder="What's this about?"
                  value={contactFormData.subject}
                  onChange={handleonChange}
                  required
                />
              </label>
              <label className="block space-y-1.5">
                <span className={labelClass}>Message</span>
                <textarea
                  name="content"
                  rows={5}
                  className={cn(fieldClass, "h-auto resize-none py-3")}
                  placeholder="Say hello..."
                  value={contactFormData.content}
                  onChange={handleonChange}
                  required
                />
              </label>
              <div className="flex flex-col-reverse items-center gap-3 pt-2 sm:flex-row sm:justify-between">
                <p
                  aria-live="polite"
                  className={cn(
                    "text-xs",
                    status === "error" ? "text-red-500" : "text-muted-foreground"
                  )}
                >
                  {status === "sent"
                    ? "Thanks! Your message is on its way."
                    : status === "error"
                    ? "Something went wrong. Please try again."
                    : "I usually reply within a day or two."}
                </p>
                <Button
                  type="submit"
                  className="group h-11 w-full gap-2 rounded-full px-6 transition-all duration-200 hover:shadow-lg active:scale-[0.98] sm:w-auto"
                  disabled={loading}
                >
                  {loading ? "Sending..." : "Send message"}
                  {!loading && (
                    <SendIcon className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  )}
                </Button>
              </div>
            </form>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 18}>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
              {Object.values(DATA.contact.social)
                .filter((social) => social.navbar)
                .map((social) => (
                  <Link
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    aria-label={social.name}
                    title={social.name}
                    className="flex items-center gap-2 rounded-full border bg-card/50 px-3.5 py-1.5 text-xs text-muted-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-200 hover:text-foreground hover:shadow-[0_6px_18px_-8px_rgba(79,70,229,.55)] dark:hover:border-indigo-800/60 dark:hover:shadow-[0_6px_20px_-8px_rgba(129,140,248,.6)]"
                  >
                    <social.icon className="size-3.5" />
                    {social.name}
                  </Link>
                ))}
            </div>
          </BlurFade>
        </div>
      </section>
    </main>
  );
}
