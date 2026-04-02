import './Card.css'

function Card({flag}) {
    const {name, population, region, capital, flag: flagUrl} = flag;
    return(
        <div className='card'>
            <div className='content'>
                <img className='icon-flag' src={flagUrl} alt='flag'/>
                <div className='discription'>
                    <h4 className='name'>{name}</h4>
                    <p className='population'>Population: {population}</p>
                    <p className='region'>Region: {region}</p>
                    <p className='capital'>Capital: {capital}</p>
                </div>
            </div>
        </div>
    )
}

export default Card