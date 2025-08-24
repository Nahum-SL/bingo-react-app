import {Routes, Route, Router} from 'react-router-dom';
import Landing from '../pages/Landing';
import Navbar from '../components/Navbar';
import Tabla from '../pages/tabla';
import User from '../components/User';

function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Tabla />}/>
            <Route path="/User" element={<User />} />
        </Routes>
    );
}

export default AppRoutes;