import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Generos from '../components/generos/Generos';
import Directores from '../components/directores/Directores';
import Productoras from '../components/productoras/Productoras';
import Medias from '../components/medias/Medias';
import Tipos from '../components/tipos/Tipos';
import '../styles/AppRoutes.css';

export default function AppRoutes() {
    return (
        <Router>
            <nav className="navbar navbar-expand-lg navbar-dark bg-dark rubik-lines-regular">
                <div className="container-fluid">
                    <Link className="navbar-brand" to="/">
                        🎬 Películas
                    </Link>
                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarNav"  
                        aria-controls="navbarNav"
                        aria-expanded="false"
                        aria-label="Toggle navigation"  
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarNav">
                        <ul className="navbar-nav ms-auto">
                            <li className="nav-item">
                                <Link className="nav-link" to="/generos">
                                    Géneros
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link" to="/directores">
                                    Directores
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link" to="/medias">
                                    Medias
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link" to="/tipos">
                                    Tipos
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link" to="/productoras">
                                    Productoras
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>


            <Routes>
                <Route path="/" element={<Generos />} />
                <Route path="/generos" element={<Generos />} />
                <Route path="/directores" element={<Directores />} />
                <Route path="/productoras" element={<Productoras />} />
                <Route path="/medias" element={<Medias />} />
                <Route path="/tipos" element={<Tipos />} />
            </Routes>
        </Router>
    );
}
