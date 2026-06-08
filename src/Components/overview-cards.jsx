export const OverviewCards = ({img, title, description}) => {
    return(
        <div className="flex items-center gap-3 bg-gray-200 p-5 pb-4 rounded-xl w-[300px] mt-4">
            <span>
            <img className="object-contain h-8 w-8" src={img} />
            </span>
            <div>
            <p className="text-xs pt-2 font-bold">{title}</p>
            <p className="text-xs pt-2">{description}</p>
            </div>
            </div>
    )
}