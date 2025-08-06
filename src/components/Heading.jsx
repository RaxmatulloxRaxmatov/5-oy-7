
const Heading = ({type, title, classList}) => {
  if(type == "h1"){
    return <h1 className={`${classList} font-bold text-[42px] text-[#000000]`}>{title}</h1>
  }
}

export default Heading