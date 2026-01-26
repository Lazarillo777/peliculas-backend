import React, { useEffect, useState } from "react";
import { obtenerMedias } from "../../services/MediasService";

export default function Medias() {

    const [medias, setMedias] = useState([]);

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
                                            <video src={media.url}></video>
                                            <p className="card-text text-muted">{media.descripcion}</p>
                                            <p className="card-text text-muted">{media.anioEstreno}</p>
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