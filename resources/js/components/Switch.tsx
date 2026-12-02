import { useState } from "react"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

const Switch = () => {
  const [checked, setChecked] = useState(false)

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <label className="relative inline-flex items-center cursor-pointer">
          <input
            className="peer hidden"
            id="toggle"
            type="checkbox"
            checked={checked}
            onChange={(e) => setChecked(e.target.checked)}
          />
          <div className="relative flex h-9 w-20 items-center rounded-full bg-[#F7F8FA] shadow-sm duration-300 
            after:absolute after:left-[5px] after:h-7 after:w-7 after:rounded-full 
            after:bg-[var(--wwf-secondry)] after:shadow-md after:duration-300 after:content-[''] 
            peer-checked:after:translate-x-[42px] peer-checked:after:bg-[var(--wwf-primary)]"
          />

          {/* Teacher SVG */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 512 512"
            className="absolute left-[11px] h-4 w-4 fill-white peer-checked:fill-black"
          >
            <g>
              <path d="M484.119 343.741V48.195H88.187V159.89c30.976 11.39 53.132 41.189 53.132 76.068 0 20.254-7.489 38.781-19.82 53h95.968l86.5-42.555 13.243 26.919-81.283 39.988v22.65a67.377 67.377 0 0 1-11.537 37.781H512v-30zM368.562 107.005v30H203.743v-30zm-190.701 93.569v-30h216.583v30z"></path>
              <circle cx="60.305" cy="235.957" r="51.013"></circle>
              <path d="M205.926 335.96v-17.003H60.305C27 318.957 0 345.957 0 379.262v84.543h120.611s-.021-89.704-.028-90.077h47.574c20.859 0 37.769-16.909 37.769-37.768z"></path>
            </g>
          </svg>

          {/* Student SVG */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 32 32"
            className="absolute right-[11px] h-4 w-4 fill-black peer-checked:fill-white"
          >
            <g>
              <path d="m16.927 5.189 12.157 7.064a.712.712 0 0 1 0 1.232l-12.157 7.064a2.402 2.402 0 0 1-2.415 0L2.355 13.485a.712.712 0 0 1 0-1.232l12.157-7.064a2.407 2.407 0 0 1 2.415 0z"></path>
              <path d="m29.08 13.49-4.13 2.4-8.02 4.66c-.75.43-1.67.43-2.42 0l-8.02-4.66-4.14-2.4a.721.721 0 0 1 0-1.24l12.16-7.06c.75-.43 1.67-.43 2.42 0l12.15 7.06c.48.28.48.96 0 1.24z"></path>
              <path d="M17.684 21.847c-.603.345-1.279.526-1.964.526s-1.361-.181-1.956-.521L6.49 17.625v3.755c0 .84.44 1.61 1.17 2.03l5.07 2.93a6.001 6.001 0 0 0 5.97 0l5.08-2.93c.72-.42 1.17-1.19 1.17-2.03v-3.755zM29.3 22.707v-7.61l-1.801 1.046v6.563a1.601 1.601 0 1 0 1.801.001z"></path>
            </g>
          </svg>
        </label>
      </TooltipTrigger>

      <TooltipContent side="bottom" className="z-[1001] rounded-sm py-2">
        {checked ? "I'm a Student" : "I'm a Teacher"}
      </TooltipContent>
    </Tooltip>
  )
}

export default Switch
