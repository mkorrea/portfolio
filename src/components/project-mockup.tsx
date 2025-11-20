import { Button } from "@nextui-org/react"
import { ExternalLink } from "lucide-react"


interface ProjectMockupProps {
  mockupImage: string
  name: string
  summary: string
  description: string
  link?: string
}

export function ProjectMockup({ mockupImage, name, summary, description, link }: ProjectMockupProps) {
  return(
    <div className="flex flex-col items-center justify-center w-fit select-none">
      <img src={mockupImage} alt="Imagem do Projeto" className="w-8/12 xl:w-5/12 select-none"/>

      <div className="flex items-center gap-x-4">
        <h2 className=" text-center text-zinc-100 font-bold tracking-wide text-lg  lg:text-2xl">
          {name}
        </h2>

        {link && (
          <Button className="bg-indigo-600 text-zinc-300 font-bold ">
            <a href="https://iigdpb.com" target="_blank" className="flex items-center gap-x-2">
              Acessar
              <ExternalLink size={16} className="text-zinc-300/50" />
            </a>
          </Button>
        )}
      </div>
      
      <p className="w-8/12 xl:w-5/12 select-none text-[2.7vw] text-zinc-300 text-center leading-loose italic py-2
        sm:text-base 
        lg:text-xl lg:max-w-[800px] lg:leading-normal ">
        {summary}
      </p>

      <p className="w-9/12 xl:w-7/12 select-none text-[2.7vw] max-w-[65%] text-zinc-500 text-center leading-relaxed  
        sm:text-sm 
        lg:max-w-[1000px] lg:leading-normal ">
        {description}
      </p>
    </div>
  )
}