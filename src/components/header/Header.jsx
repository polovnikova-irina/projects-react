import darkModeIcon from '../../assets/images/Dark-Mode-Icon-Container.png';
import './header.css'

function Header() {
    return(
        <div className='header'>
            <p className='header__title'>Where in the world?</p>
            <div className='mode'>
                <img className='mode__icon' src={darkModeIcon} alt="dark mode"/>
                <p className='mode__text'>Dark Mode</p>
            </div>
        </div>
    )
}

export default Header