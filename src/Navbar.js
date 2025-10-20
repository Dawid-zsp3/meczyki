import meczykiLogo from './zdjecia/meczyki.png';

function Navbar () {
    return(
        <nav className="Nawigacja">
            <ul className="menu">
                <img src={meczykiLogo} alt="Meczyki"/>
                <li>NEWSY</li>
                <li> WYNIKI NA ŻYWO</li>
                <li>SPORTBUZZ</li>
                <li>SKRÓTY</li>
                <li>TYPY</li>
                <li>BUKMACHERZY</li>
                <button>Zaloguj się</button>
            </ul>

        </nav>
    );
}
export default Navbar;