export const AboutCards = ({title, img, text, description}) => {
    return (
        <section className="flex flex-col gap bg-white p-[20px] w-[30%] rounded-xl mt-5 cursor-pointer shadow">
            <div className="flex items-center justify-between  ">
               <h2 className="text-sm ">{title}</h2> 
            <img className=" w-5 h-5" src={img} alt=""/>
            </div>
             <h3 className="font-bold text-xl pt-2">{text}</h3>
             <p className="text-[14px] text-[#10B981] font-normal whitespace-nowrap">{description}</p>
        </section>
    )
}