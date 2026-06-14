import { SkillsAndEducation } from "../../constants/SocialLinks"
import SkillCard from "./SkillCard"

const Page5 = () => {
    return (
        <div className='w-full min-h-screen relative px-6 lg:p-18'>
            <h2 className='mt-6 lg:mt-50 text-2xl lg:text-6xl font-bold'>../Skills & Interests</h2>
            <div className="flex flex-col mt-8 lg:mt-18 gap-6 lg:gap-14">
            {SkillsAndEducation.map((skill) =>
                    <SkillCard key={skill.title} skill={skill}/>
            )}
            </div>
        </div>
    )
}

export default Page5