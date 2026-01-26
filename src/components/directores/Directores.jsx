import React, { useEffect, useState } from "react";
import { obtenerDirectores } from "../../services/DirectorService";

export default function Directores() {
    const [directores, setDirectores] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Función para obtener la lista de directores
    const listaDirectores = async () => {
        try {
            setLoading(true);
            const response = await obtenerDirectores();
            console.log("Respuesta completa:", response);
            const directoresData = response.data.data || response.data;
            setDirectores(Array.isArray(directoresData) ? directoresData : []);
            console.log("Directores cargados:", directoresData);
        } catch (error) {
            console.error("Error detallado:", error);
            setError("Error al cargar los directores");
        } finally {
            setLoading(false);
        }
    }

    // useEffect para cargar los directores al montar el componente
    useEffect(() => {
        listaDirectores();
    }, [])

    // Renderizado del componente, para mostrar la lista de directores
    return (
        <div className="container mt-5">
            <div className="row">
                <div className="col-md-12">
                    <h1 className="mb-4 text-primary">Directores de Películas</h1>
                    
                    {loading && (
                        <div className="spinner-border text-primary" role="status">
                            <span className="visually-hidden">Cargando...</span>
                        </div>
                    )}

                    {error && (
                        <div className="alert alert-danger" role="alert">
                            {error}
                        </div>
                    )}
                    
                    {!loading && directores.length === 0 && !error && (
                        <div className="alert alert-info" role="alert">
                            No hay directores disponibles
                        </div>
                    )}

                    {!loading && directores.length > 0 && (
                        <div className="row">
                            {directores.map((director) => (
                                <div key={director.id} className="col-md-6 col-lg-4 mb-4">
                                    <div className="card h-100 shadow-sm hover-card">
                                        <div className="card-body">
                                            <h5 className="card-title text-dark">{director.nombres}</h5>
                                            <p className="card-text text-muted">{director.estado}</p>
                                        <div className="card-footer bg-light border-top">
                                            <button className="btn btn-sm btn-primary">Ver detalles</button>
                                        </div>
                                        </div>
                                        
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            <style>{`
                .hover-card {
                    transition: transform 0.3s ease, box-shadow 0.3s ease;
                    cursor: pointer;
                }
                .hover-card:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.2) !important;
                }
            `}</style>
        </div>
    );
}
