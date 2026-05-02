import { useState } from "react";
import './Country.css';

const Country = ({ country }) => {
    const { name, flags, cca2 } = country;

    const [visited, setVisited] = useState(false);

    const handleVisited = () => {
        setVisited(true);
    }
    return (
        <div className="country-card">
            <h3>{name.common}</h3>
            <img src={flags.png} alt="" />
            <p><small>Code: {cca2}</small></p>
            <button onClick={handleVisited}>Visited</button>
            {/* {visited ? 'I have visited this country.' : 'I want to visit'} */}
        </div>
    )
}

export default Country;