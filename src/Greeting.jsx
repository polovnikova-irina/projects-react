import './greeting.css'

function Greeting() {
    const hour = new Date().getHours();

    let res = '';
    let classname = '';

    if (hour < 12) {
        res = 'Доброе утро!'
        classname = 'morning'
    } else if (hour < 18) {
        res = 'Добрый день!'
        classname = 'day'
    } else {
        res = 'Добрый вечер!'
        classname = 'evening'
    }
    return(
    <>
        <p className={classname}>{res}</p>
    </>
    )
}

export default Greeting