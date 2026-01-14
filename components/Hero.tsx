import React from 'react'
import { SparklesText } from './magicui/sparkles-text'
import { TerminalDetail } from './TerminalDetail'
import { AuroraText } from './magicui/aurora-text'
import { TypewriterHero } from './ui/typewriter-hero'
import { FaGithub } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa6";
import { FaDiscord } from "react-icons/fa6";
import { BsMicrosoftTeams } from "react-icons/bs";
import Link from 'next/link'
import { Button } from './ui/button'
import DownloadCVButton from './DownloadCVButton'

const Hero = () => {
    const socialLinks = [
        { id: 1, icon: FaGithub, color: "#6e5494", size: 20, link: "https://github.com/yuyalwinoo" },
        { id: 2, icon: FaLinkedinIn, color: "#0077B5", size: 20, link: "https://www.linkedin.com/in/yuya-lwin-oo-907951130/" },
        { id: 3, icon: FaDiscord, color: "#738ADB", size: 20, link: "https://discord.com/users/1245615803878084619" },
        { id: 4, icon: BsMicrosoftTeams, color: "#5864A6", size: 20, link: "https://teams.microsoft.com/l/chat/0/0?users=yuyal1593@gmail.com" }
    ];

    return (
        <div className='mt-20'>
            <TypewriterHero
                title="Hello, I'm"
                description="LEARN & GROW"
                words={["Yuya Lwin Oo", "Fullstack Developer"]}
                typingSpeed={80}
                deletingSpeed={40}
                pauseDuration={2000}
            />
            <div className='flex justify-center items-center gap-5 my-10'>
                {
                    socialLinks.map(({ id, icon: Icon, color, size, link }) => (
                        <div key={id} className="p-2 rounded-md shadow-lg border hover:bg-gray-100 transition-colors">
                            <Link href={link} target="_blank" rel="noopener noreferrer">
                                <Icon size={size} color={color} />
                            </Link>
                        </div>
                    ))
                }

                <DownloadCVButton/>
            </div>
        </div>
    )
}

export default Hero