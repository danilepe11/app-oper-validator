import { useEffect, useState } from "react";
import "../styles/home.css";
import {
  getMealAuthorizations,
  deleteMealAuthorization,
} from "../api/mealAuthorizationService";
import type { MealAuthorization } from "../api/mealAuthorizationService";

const MealAuthorizations = () => {
  const [data, setData] = useState<MealAuthorization[]>([]);
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(10);
  const [total, setTotal] = useState(0);

  const fetchData = async () => {
    try {
      const response = await getMealAuthorizations(page, size);
      setData(response.items);
      setTotal(response.total);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchData();
  }, [page, size]);

  const handleDelete = async (id: number) => {
    await deleteMealAuthorization(id);
    fetchData();
  };

  const totalPages = Math.ceil(total / size) || 1;

  return (
    <div className="page-shell">
      <div className="page-header">
        <span className="page-eyebrow">Autorizaciones / Gestión</span>
        <h1 className="page-title">Autorizaciones</h1>
        <p className="page-description">
          Consulta y administra los registros de autorización de almuerzos.
        </p>
      </div>

      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Documento</th>
              <th>Fecha</th>
              <th>Permitido</th>
              <th>Lugar</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {data.map((auth) => (
              <tr key={auth.id}>
                <td>{auth.id}</td>
                <td>{auth.person_id}</td>
                <td>{auth.date}</td>
                <td>
                  <span className={auth.allowed ? "badge-yes" : "badge-no"}>
                    {auth.allowed ? "Permitido" : "No permitido"}
                  </span>
                </td>
                <td>{auth.delivery_place}</td>
                <td>
                  <button
                    onClick={() => handleDelete(auth.id)}
                    className="button-danger"
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="paginator">
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="button-secondary"
          >
            Anterior
          </button>

          <span>
            Página {page} de {totalPages}
          </span>

          <div className="table-pagination-actions">
            <select
              value={size}
              onChange={(e) => {
                setSize(Number(e.target.value));
                setPage(1);
              }}
              className="input table-size-select"
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
            </select>

            <button
              disabled={page * size >= total}
              onClick={() => setPage(page + 1)}
              className="button-secondary"
            >
              Siguiente
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MealAuthorizations;