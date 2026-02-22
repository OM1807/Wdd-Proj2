import Textbox from "./Textbox";
let Electricity = ({setElectricityBill}) => {
    return (
        <>
            <Textbox fn={setElectricityBill} placeholder={"Electricity"}/>
        </>
    )
}

export default Electricity;