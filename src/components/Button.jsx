const Button = ({ children, title, className = "", type }) => {
  if (type === "b1") {
    return (
      <button
        className={`
          ${className}
          w-[450px] h-[60px] px-[198px] py-[18px]
          rounded-[76px] bg-[#1da1f2]
          cursor-pointer duration-300 hover:opacity-90
          font-bold text-lg text-center text-white
          flex justify-center items-center
        `}
      >
        {children || title}
      </button>
    );
  }
  return null;
};

export default Button;
