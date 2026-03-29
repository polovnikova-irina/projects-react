import './App.css';
import People from "./pages/People.jsx";
import UserProfile from "./pages/UserProfile.jsx";
import {USER} from "./user.js";
import {USERS} from "./usersConfig.js";

function App() {
    return (<>
        <People/>
        <UserProfile user={USER} />
        <div>
            {USERS.map((user) => (
            <UserProfile key={user.id} user={user} />))}
        </div>
    </>)
}

export default App
