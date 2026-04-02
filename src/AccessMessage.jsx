import './access-message.css'

function AccessMessage({age}) {
    return (
        <>
            <p className={age < 18 ? 'red' : 'green'}>{age < 18 ? 'Доступ запрещён' : 'Добро пожаловать!'}</p>
        </>)
}

export default AccessMessage