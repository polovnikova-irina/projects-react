import searchIcon from '../../assets/images/search.svg'
import './search.css'

function Search() {
    return (
        <div className="search">
            <img className="search__icon" src={searchIcon} alt="search"/>
            <input className="search__input" placeholder="Search for a country…"/>
        </div>
    )
}

export default Search