import React, { useEffect, useState } from "react";
import { obtenerProductoras } from "../../services/ProductorasService";

export default function Productoras() {

    const [productoras, setProductoras] = useState([]);

    // Función para obtener la lista de productoras
    const listaProductoras = async () => {
        try {
            const {data} = await obtenerProductoras();
            setProductoras(data);
            console.log(data);
        } catch (error) {
            console.log(error);
        }
    }

    // useEffect para cargar las productoras al montar el componente
    useEffect(() => {
        listaProductoras();
    }, [])

    // Renderizado del componente, para mostrar la lista de productoras
    return (
        <div className="container mt-5">
            <div className="row">
                <div className="col-md-12">
                    <h1 className="mb-4 text-primary">Productoras</h1>

                    {productoras.length === 0 ? (
                        <div className="alert alert-info" role="alert">
                            No hay productoras disponibles
                            </div> 
                            ) : (<div className="row">
                            {productoras.map((productora) => (
                                <div key={productora.id} className="col-md-6 col-lg-4 mb-4">
                                    <div className="card h-100 shadow-sm hover-card">
                                        <div className="card-body">
                                            <h5 className="card-title text-dark">{productora.nombreDeLaProductora}</h5>
                                            <p className="card-text text-muted">{productora.descripcion}</p>
                                            <img src={productora.slogan} alt="" />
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