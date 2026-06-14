import type { iSkillsAndEducation } from "../../constants/SocialLinks"
import GithubLinkButton from "./GithubLinkButton"

const SkillCard = ({ skill }: { skill: iSkillsAndEducation }) => {
    const renderSkills = () => {
        if (typeof skill.skills === 'string') return skill.skills
        if (Array.isArray(skill.skills)) return skill.skills.join(' / ')
        return ''
    }

    const isDevOps = skill.title.toLowerCase() === 'devops'

    return (
        <div className={`border lg:border-2 border-foreground/30 px-6 py-4 pb-5 lg:px-14 lg:py-12 rounded-4xl ${isDevOps ? 'max-w-6xl' : 'w-full'} hover:bg-foreground text-foreground/30 hover:text-background transition-all duration-300 ease-in-out cursor-auto`}>
            <div className='flex items-center justify-between gap-4 relative'>
                <h2 className='text-2xl lg:text-6xl font-bold'>{skill.title}</h2>
                {isDevOps && (
                    <GithubLinkButton />
                )}
            </div>
            <p className='mt-1 lg:mt-5 text-sm lg:text-4xl lg:leading-15'> - {renderSkills()}</p>
        </div>
    )
}

export default SkillCard