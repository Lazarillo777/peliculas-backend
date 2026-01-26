import React, { useEffect, useState } from "react";
import { obtenerTipos } from "../../services/TiposService";

export default function Tipos() {

    const [tipos, setTipos] = useState([]);

    const listaTipos = async () => {
        try {
            const {data} = await obtenerTipos();
            setTipos(data);
            console.log(data);
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
      listaTipos();
    }, [])

    return (
        <div className="container mt-5">
            <div className="row">
                <div className="col-md-12">
                    <h1 className="mb-4 text-primary">Tipos de Medias</h1>
                    {tipos.length === 0 ? (
                        <div className="alert alert-info" role="alert">
                            No hay tipos disponibles
                            </div>
                            ) : (<div className="row">
                            {tipos.map((tipo) => (
                                <div key={tipo.id} className="col-md-6 col-lg-4 mb-4">
                                    <div className="card h-100 shadow-sm hover-card">
                                        <div className="card-body">
                                            <h5 className="card-title text-dark">{tipo.nombre}</h5>
                                            <p className="card-text text-muted">{tipo.descripcion}</p>
                                        </div>
                                        <div className="card-footer bg-light border-top">
                                            <button className="btn btn-sm btn-primary">Ver detalles</button>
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