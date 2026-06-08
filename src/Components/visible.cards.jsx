export const VisibleCards = ({img, title, description }) => {
    return (
        <div className="flex flex-col bg-white w-50 rounded-xl p-5 h-30 space-y-3">
            <img className="h-6 w-6 object-contain"  src={img} />
            <h4 className="text-xs">{title}</h4>
            <p className="font-semibold">{description}</p>
        </div>
    )
}