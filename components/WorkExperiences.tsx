import { MdWork } from "react-icons/md";

const WorkExperiences = () => {
    const workExp = [
        { 
            id:1, name: "Confidential Client (Freelance)", 
            position: 'Full-Stack Developer', 
            activeYear: "06/2024 – present", 
            address:'#' 
        },
        { 
            id:2, 
            name: "ALJ MYANMAR CO.,LTD", 
            position: 'Web Developer', 
            activeYear: "07/2023 – 05/2024", 
            address:'https://www.aljmyanmar.com/' 
        },
        { 
            id:3,
            name: "BRYCEN MYANMAR CO.,LTD", 
            position: 'Software Engineer', 
            activeYear: "09/2019 – 06/2023", 
            address:'https://www.brycenmyanmar.com.mm/' 
        },
    ]
  return (
    <div className="flex flex-col items-center">
        <h1 className="my-8 text-3xl font-bold">Work Experiences</h1>
        {workExp.map(exp => (
            <div key={exp.id} className="flex flex-col w-10/12 lg:w-1/2 mx-auto my-2 justify-center p-5 rounded-md shadow-lg border">
                    <div className="flex justify-start items-center">
                        <h2 className="text-2xl font-bold">
                            <a href={exp.address} target="_blank" rel="noopener noreferrer"
                            className={`${exp.address !== '#' ? 'hover:underline' : 'cursor-default'}`}
                            >
                                {exp.name}
                            </a>
                        </h2>
                    </div>
                    <div className="flex justify-between">
                        <p className="text-sm font-semibold text-gray-500">{exp.position}</p>
                        <h3 className="text-xs font-bold">{exp.activeYear}</h3>
                    </div>
                    
            </div>
        ))}
    </div>

    
  )
}

export default WorkExperiences