

let Textbox = ({placeholder,fn}) => {
    return <input type="text" className="border-1 shadow-2xl mx-2 my-3 w-1/3 text-center" placeholder={placeholder} onChange={e=>fn(Number(e.target.value))}/>
}


export default Textbox;