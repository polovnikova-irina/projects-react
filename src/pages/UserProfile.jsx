import './user-profile.css'

function UserProfile({user}) {
    return (
        <div className='user'>
            <img className='user__img' src={user.avatarUrl} alt='avatar'/>
            <div className='descripption'>
            <p>Имя: {user.name}</p>
            <p>email: {user.email}</p>
            <p>Описание: {user.bio}</p>
            </div>
        </div>)
}

export default UserProfile