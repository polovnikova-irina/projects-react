export const PEOPLE = ['Creola Katherine Johnson: mathematician', 'Mario José Molina-Pasquel Henríquez: chemist', 'Mohammad Abdus Salam: physicist', 'Percy Lavon Julian: chemist', 'Subrahmanyan Chandrasekhar: astrophysicist'];

function People() {
    return (<ul>
            {PEOPLE.map((person, index) => <li key={index}>
                {person}
            </li>)}
        </ul>)
}

export default People
