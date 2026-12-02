import { Search, SlidersHorizontal } from "lucide-react";
import { CardFeed } from "./card/CardFeed";

type Props = {
  movies: Movie[];
};

export const MovieSection = ({ movies }: Props) => {
  return (
    <div className='w-full h-[1000px] sm:px-5 md:px-8 lg:px-8 xl:px-8'>
        <div className='w-full h-[59px] mt-12 flex justify-between items-end'>
            <div className='h-full flex gap-3 items-center pb-6'>
                <div className='text-[30px] text-[#0A0A0A] font-bold font-geistSans dark:text-[#FAFAFA]'>Now showing</div>
                <div className='text-[14px] text-[#737373] font-normal font-geistSans dark:text-[#A1A1A1]'>20 movies</div>
            </div>
            <div className='w-[288px] h-[44px] rounded-full bg-[#F5F5F566] border border-[#D6D3D1] flex items-center dark:bg-[#FFFFFF0B] dark:border-[#525252]'>
                <button>
                    <Search className="m-3 text-[#737373] font-normal" size={19}/>
                </button>
                <input type="text" placeholder='Find your next movie' className="placeholder:text-[#737373] placeholder:font-normal focus:outline-none focus:ring-0 focus:border-transparent"/>
            </div>
        </div>
        <div className='w-full h-[28px] mt-8 flex gap-2'>
            <div className="flex justify-center items-center w-[28px] h-[28px] mr-2">
                <SlidersHorizontal className="text-[#737373] dark:text-[#A1A1A1]" size={16}/>
            </div>
            <div className="bg-[#FFFFFF] border border-[#D6D3D1] rounded-full px-3 h-[28px] flex items-center text-[12.8px] text-[#0A0A0A] font-medium dark:border-[#525252] dark:text-[#FAFAFA] dark:bg-[#FFFFFF0B]">All halls</div>
        </div>
        <CardFeed movies={[]} />
    </div>
  )
}
