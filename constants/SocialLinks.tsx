import { RiFacebookCircleFill, RiGithubFill, RiInstagramLine, RiLinkedinFill, RiTwitterXLine } from "@remixicon/react";

export const socialLinks = [
    {
        icon: <RiGithubFill className="size-6 lg:size-14 fill-background dark:fill-foreground group-hover:fill-foreground dark:group-hover:fill-background" />,
        label: "Github"
    },
    {
        icon: <RiFacebookCircleFill className="size-6 lg:size-14 fill-background dark:fill-foreground group-hover:fill-foreground dark:group-hover:fill-background transition-all duration-300 ease-in-out" />,
        label: "Facebook"
    },
    {
        icon: <RiTwitterXLine className="size-6 lg:size-14 fill-background dark:fill-foreground group-hover:fill-foreground dark:group-hover:fill-background transition-all duration-300 ease-in-out" />,
        label: "Twitter"
    },
    {
        icon: <RiLinkedinFill className="size-6 lg:size-14 fill-background dark:fill-foreground group-hover:fill-foreground dark:group-hover:fill-background transition-all duration-300 ease-in-out" />,
        label: "Linkedin"
    },
    {
        icon: <RiInstagramLine className="size-6 lg:size-14 fill-background dark:fill-foreground group-hover:fill-foreground dark:group-hover:fill-background transition-all duration-300 ease-in-out" />,
        label: "Instagram"
    },
]

export interface iSkillsAndEducation {
    title: string;
    skills: string[] | string ;
}


export const SkillsAndEducation : iSkillsAndEducation[] = [
    {
        title: "Front-end",
        skills: ["Typescript", "React", "Next.js", "TailwindCSS", "Zustand", "GSAP", "React Native", "Motion.dev", "Many more."]
    },
    {
        title: "Back-end",
        skills: ["Node.js", "Express.js", "MongoDB", "PostgreSQL", "MySQL", "Redis", "Joi Validation", "JWT", "Many more."]
    },
    {
        title: "DevOps",
        skills: ["Linux", "Docket", "Kubernetis", "AWS", "Git", "(CI/CD) Jenkins", "Many more."]
    },
    {
        title: "Interests",
        skills: ["System Design", "Open Source", "Music", "Travel", "Cinematography", "Gaming", "UI/UX Design"]
    },
    {
        title: "Education",
        skills: "Batchelor Of Computer Application (BCA) in Karim City College 2022 - 2027"
    },
]