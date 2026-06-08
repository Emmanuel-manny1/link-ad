export const Header = ({ title, setSidebarOpen }) => {
  return (
    <header className="bg-white flex sticky top-0 z-1000 items-center justify-between pt-[8px] h-15 pb-[20px]">
      {/* Hamburger - mobile only */}
      <button
        className="w-5 flex flex-col gap-1 cursor-pointer lg:hidden"
        onClick={() => setSidebarOpen(true)}
      >
        <span className="h-1 bg-black rounded"></span>
        <span className="h-1 bg-black rounded"></span>
        <span className="h-1 bg-black rounded"></span>
      </button>

      <h1 className="text-2xl font-medium ml-[20px]">{title}</h1>

      <div className="flex max-w-[100%] h-10 gap-5 mr-[20px] items-center">
        <img
          className="w-8 h-8 cursor-pointer"
          src="/images/Component-3.png"
          alt="icon"
        />
        <img
          className="w-8 h-8 cursor-pointer"
          src="/images/Frame-100.png"
          alt="icon"
        />
        <img
          className="w-8 h-8 cursor-pointer"
          src="/images/Ellipse-7.png"
          alt="avatar"
        />
      </div>
    </header>
  );
};
