import Textbox from "./Textbox";

let Telephone = ({setPhoneBill}) => {
    return (
        <>
            <Textbox fn={setPhoneBill} placeholder={"Telephone"} />
        </>
    )
}

export default Telephone;