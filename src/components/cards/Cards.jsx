import {FLAGS} from "../../flagsConfig.js";
import Card from "../card/Card.jsx";
import './cards.css'

function Cards() {
    return (
        <div className='cards'>
            {FLAGS.map((item) => (
                <Card key={item.numericCode} flag={item}/>
            ))}
        </div>
    )
}

export default Cards