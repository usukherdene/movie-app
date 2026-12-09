import { ArrowLeft, Star, Clock, Calendar } from "lucide-react";
import { Badge } from "@/src/components/ui/badge";



type Props = {
  movie: MovieDetails;
};



export const FeaturedMovie = ({movie}: Props) => {
  
  return (
    <div className="relative mx-auto w-full h-[462px] sm:h-[521px]">
  <div className="absolute inset-0 mx-auto w-full z-10 bg-[linear-gradient(180deg,rgba(9,9,11,0)_0%,#09090B_100%)]">
    {/* <img src="" alt="" className="absolute inset-0 w-full h-full object-cover"/> */}
  </div>

  <div className="absolute inset-0 mx-auto w-full max-w-[80rem] z-20 px-8 sm:px-5 py-10 flex flex-col gap-8">
    <div className="w-[108px] h-[16px] flex items-center gap-2 text-[#9F9FA9]">
      <ArrowLeft size={15} />
      <div className="text-[#9F9FA9] text-[12px] font-normal">
        Back to movies
      </div>
    </div>

    <div className="w-full h-[332px] flex items-end gap-10">
      <div className="w-[176px] h-[264px] shrink-0">
        <img src="" alt="" />
      </div>

      <div className="max-w-[672px] w-full h-full flex flex-col justify-around">
        <Badge
            variant="outline"
            //   key={item}
            className={`px-3 cursor-pointer bg-[#00000099] border border-[#FFFFFF33] text-[10px] text-white font-semibold h-[20px]`}>HALL A
        </Badge>
        <div className="text-white text-[60px] font-black h-[60px] leading-[60px]">Resident Evil</div>
        <div className="h-[16px] w-full flex items-center gap-3">
            <div className="w-[16px] h-[16px] text-[#E7E5E4] flex items-center justify-center"><Star size={12}/></div>
            <div className="text-[#E7E5E4] text-[12px] font-normal">7.5</div>
            <div className="text-[12px] text-[#52525C] font-normal">|</div>
            <div className="w-[16px] h-[16px] text-[#D4D4D8] flex items-center justify-center"><Clock size={12}/></div>
            <div className="text-[#D4D4D8] text-[12px] font-normal">94 min</div>
            <div className="text-[12px] text-[#52525C] font-normal">|</div>
            <div className="text-[#D4D4D8] text-[12px] font-normal">Horror</div>
        </div>
        <div className="h-[56px] leading-[18px] text-[14px] text-[#D4D4D8] font-normal">Medical courier Bryan unwittingly finds himself fighting for survival as one</div>
        <div className="h-[16px] w-full flex gap-1">
            <div className="text-[12px] text-[#E4E4E7] font-semibold">Starring</div>
            <div className="text-[12px] text-[#9F9FA9] font-normal">Dicaprio</div>
        </div>
        <div className="w-[128px] h-[32px] bg-[#FFFFFF0D] rounded-[10px] border border-[#FFFFFF33] text-white flex items-center justify-between px-[10px]">
            <Calendar size={16}/>
            <div className="text-[14px] text-white font-medium">Watch trailer</div>
        </div>
      </div>
    </div>
  </div>
</div>
  )
}
