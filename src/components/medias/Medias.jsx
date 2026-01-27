import React, { useEffect, useState } from "react";
import { obtenerMedias } from "../../services/MediasService";

export default function Medias() {

    const [medias, setMedias] = useState([]);
    const [mediaSeleccionada, setMediaSeleccionada] = useState(null);

    const listaGeneros = async () => {
        try {
            const {data} = await obtenerMedias();
            setMedias(data);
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
                    <h1 className="mb-4 text-primary">Medias</h1>

                    {medias.length === 0 ? (
                        <div className="alert alert-info" role="alert">
                            No hay medias disponibles
                            </div>
                            ) : (<div className="row">
                            {medias.map((media) => (
                                <div key={media.id} className="col-md-6 col-lg-4 mb-4">
                                    <div className="card h-100 shadow-sm hover-card">
                                        <div className="card-body">
                                            <h5 className="card-title text-dark">{media.titulo}</h5>
                                            
                                            <img src={media.imagen} alt={media.titulo} />
                                            <p className="card-text text-muted">{media.descripcion}</p>
                                            <p className="card-text text-muted">{media.anioEstreno}</p>
                                        </div>
                                        <div className="card-footer d-flex gap-2">
                                    <button
                                        className="btn btn-sm btn-primary flex-grow-1"
                                        onClick={() => setMediaSeleccionada(media)}
                                    >
                                        Ver detalles
                                    </button>
                                            

                                            {media.url && (
                                                <a 
                                                    href={media.url} 
                                                    target="_blank" 
                                                    rel="noopener noreferrer"
                                                    className="btn btn-sm btn-danger flex-grow-1"
                                                >
                                                    🎬 Ver Trailer
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                                {/* 🔍 MODAL DE DETALLES */}
            {mediaSeleccionada && (
                <div className="modal show fade d-block" tabIndex="-1">
                    <div className="modal-dialog modal-lg modal-dialog-centered">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">
                                    {mediaSeleccionada.titulo}
                                </h5>
                                <button
                                    className="btn-close"
                                    onClick={() => setMediaSeleccionada(null)}
                                />
                            </div>

                            <div className="modal-body">
                                <img
                                    src={mediaSeleccionada.imagen}
                                    alt={mediaSeleccionada.titulo}
                                    className="img-fluid mb-3 rounded"
                                />

                                <p>{mediaSeleccionada.sinopsis || mediaSeleccionada.descripcion}</p>

                                <ul className="list-group">
                                    <li className="list-group-item">
                                        <strong>Año:</strong> {mediaSeleccionada.anioEstreno}
                                    </li>
                                    <li className="list-group-item">
                                        <strong>Género:</strong> {mediaSeleccionada.generoPrincipal}
                                    </li>
                                    <li className="list-group-item">
                                        <strong>Director:</strong> {mediaSeleccionada.directorPrincipal}
                                    </li>
                                    <li className="list-group-item">
                                        <strong>Productora:</strong> {mediaSeleccionada.productora}
                                    </li>
                                    <li className="list-group-item">
                                        <strong>Tipo:</strong> {mediaSeleccionada.tipo}
                                    </li>
                                </ul>
                            </div>

                            <div className="modal-footer">
                                <button
                                    className="btn btn-secondary"
                                    onClick={() => setMediaSeleccionada(null)}
                                >
                                    Cerrar
                                </button>
                            </div>
                        </div>
                    </div>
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