import React, { useEffect, useState } from "react";
import { obtenerGeneros } from "../../services/GeneroService";

export default function Generos() {

    const [generos, setGeneros] = useState([]);

    const listaGeneros = async () => {
        try {
            const {data} = await obtenerGeneros();
            setGeneros(data);
            console.log(data);
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
      listaGeneros();
    }, [])

    return (
        <div className="container mt-5">
            <div className="row">
                <div className="col-md-12">
                    <h1 className="mb-4 text-primary">Géneros de Películas</h1>
                    
                    {generos.length === 0 ? (
                        <div className="alert alert-info" role="alert">
                            No hay géneros disponibles
                        </div>
                    ) : (
                        <div className="row">
                            {generos.map((genero) => (
                                <div key={genero.id} className="col-md-6 col-lg-4 mb-4">
                                    <div className="card h-100 shadow-sm hover-card">
                                        <div className="card-body">
                                            <h5 className="card-title text-dark">{genero.nombres}</h5>
                                            <h5 className="card-title text-dark">{genero.estado}</h5>
                                            <p className="card-text text-muted">{genero.descripcion}</p>
                                        </div>
                                        <div className="card-footer bg-light border-top">
                                            <button className="btn btn-sm btn-primary">Ver películas</button>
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