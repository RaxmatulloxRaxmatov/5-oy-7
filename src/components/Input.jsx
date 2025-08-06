const Input = ({type, title, clasList, name}) => {
    if(type == "i1"){
      return <input name={name} placeholder={title} className={`${clasList} w-[450px] h-[70px] pl-[20px] pt-[23px] pb-[23px] pr-[194px] outline-none border-2 border-black rounded-[6px]`} type="text" />
    }
}

export default Input