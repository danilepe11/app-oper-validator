import { useEffect, useMemo, useState } from "react";
import {
  getPersons,
  createPerson,
  updatePerson,
  updatePersonStatus,
} from "../api/personService";
import type { Person } from "../api/personService";
import "../styles/persons.css";

const PAGE_SIZE = 10;

const emptyFormData: Omit<Person, "id"> = {
  full_name: "",
  role: "",
  management_unit: "",
  strategic_unit: "",
  organizational_unit: "",
  schedule: "",
  start_time: "",
  macro_start_schedule: "",
  end_time: "",
  macro_end_schedule: "",
  cluster: "",
  is_active: true,
};

type FeedbackType = "success" | "error" | "warning";

const Persons = () => {
  const [persons, setPersons] = useState<Person[]>([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize] = useState(PAGE_SIZE);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState<Omit<Person, "id">>(emptyFormData);
  const [documentId, setDocumentId] = useState("");
  const [editingPersonId, setEditingPersonId] = useState<number | null>(null);

  const [feedbackMessage, setFeedbackMessage] = useState("");
  const [feedbackType, setFeedbackType] = useState<FeedbackType>("success");

  const totalPages = Math.ceil(total / PAGE_SIZE);

  const resetForm = () => {
    setFormData(emptyFormData);
    setDocumentId("");
    setEditingPersonId(null);
  };

  const showFeedback = (message: string, type: FeedbackType) => {
    setFeedbackMessage(message);
    setFeedbackType(type);
  };

  const fetchPersons = async () => {
    try {
      setLoading(true);
      const response = await getPersons(page, pageSize);
      setPersons(response.items ?? []);
      setTotal(response.total);
    } catch (error) {
      console.error("Error cargando personas", error);
      showFeedback("No fue posible cargar las personas.", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPersons();
  }, [page]);

  const handleSubmit = async () => {
    const parsedDocumentId = Number(documentId);

    if (!parsedDocumentId) {
      showFeedback("El documento es obligatorio.", "warning");
      return;
    }

    if (!formData.full_name.trim()) {
      showFeedback("El nombre es obligatorio.", "warning");
      return;
    }

    try {
      if (editingPersonId !== null) {
        await updatePerson(editingPersonId, formData);
        showFeedback("Persona actualizada correctamente.", "success");
      } else {
        await createPerson({
          id: parsedDocumentId,
          ...formData,
        });
        showFeedback("Persona creada correctamente.", "success");
      }

      resetForm();
      await fetchPersons();
    } catch (error) {
      console.error("Error guardando persona", error);
      showFeedback("Ocurrió un error al guardar la persona.", "error");
    }
  };

  const handleEdit = (person: Person) => {
    setDocumentId(String(person.id));
    setEditingPersonId(person.id);

    setFormData({
      full_name: person.full_name,
      role: person.role,
      management_unit: person.management_unit,
      strategic_unit: person.strategic_unit,
      organizational_unit: person.organizational_unit,
      schedule: person.schedule,
      start_time: person.start_time,
      macro_start_schedule: person.macro_start_schedule,
      end_time: person.end_time,
      macro_end_schedule: person.macro_end_schedule,
      cluster: person.cluster,
      is_active: person.is_active,
    });
  };

  const handleToggle = async (person: Person) => {
    try {
      await updatePersonStatus(person.id, !person.is_active);
      showFeedback("Estado actualizado correctamente.", "success");
      await fetchPersons();
    } catch (error) {
      console.error("Error actualizando estado", error);
      showFeedback("No fue posible actualizar el estado.", "error");
    }
  };

  const filteredPersons = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    if (!normalizedSearch) {
      return persons;
    }

    return persons.filter((person) => {
      return (
        person.full_name.toLowerCase().includes(normalizedSearch) ||
        String(person.id).includes(normalizedSearch) ||
        person.role.toLowerCase().includes(normalizedSearch)
      );
    });
  }, [persons, search]);

  return (
    <div className="page-shell">
      <div className="page-header">
        <span className="page-eyebrow">Operadores / Personas</span>
        <h1 className="page-title">Gestión de personas</h1>
        <p className="page-description">
          Consulta, crea y actualiza la parametrización de personas.
        </p>
      </div>

      {feedbackMessage && (
        <div className={`alert-box ${feedbackType}`}>{feedbackMessage}</div>
      )}

      <div className="persons-layout">
        <section className="section-card persons-list-panel">
          <div className="persons-section-header">
            <h2>Listado</h2>

            <div className="persons-toolbar">
              <input
                type="text"
                placeholder="Buscar por nombre, documento o cargo"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="input"
              />
              <button onClick={fetchPersons} className="button-primary">
                Buscar
              </button>
            </div>
          </div>

          <div className="table-container">
            {loading ? (
              <p>Cargando...</p>
            ) : (
              <table className="table">
                <thead>
                  <tr>
                    <th>Cédula</th>
                    <th>Nombre</th>
                    <th>Cargo</th>
                    <th>Unidad gerencial</th>
                    <th>Unidad estratégica</th>
                    <th>Unidad organizacional</th>
                    <th>Estado</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredPersons.map((person) => (
                    <tr key={person.id}>
                      <td>{person.id}</td>
                      <td>{person.full_name}</td>
                      <td>{person.role}</td>
                      <td>{person.management_unit}</td>
                      <td>{person.strategic_unit}</td>
                      <td>{person.organizational_unit}</td>
                      <td>
                        <span className={person.is_active ? "badge-yes" : "badge-no"}>
                          {person.is_active ? "Activo" : "Inactivo"}
                        </span>
                      </td>
                      <td className="actions">
                        <button
                          onClick={() => handleEdit(person)}
                          className="button-secondary"
                        >
                          Editar
                        </button>

                        <button
                          onClick={() => handleToggle(person)}
                          className="button-danger"
                        >
                          {person.is_active ? "Desactivar" : "Activar"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            <div className="paginator">
              <button
                disabled={page === 1}
                onClick={() => setPage(page - 1)}
                className="button-secondary"
              >
                Anterior
              </button>

              <span>
                Página {page} de {totalPages || 1}
              </span>

              <button
                disabled={page === totalPages || totalPages === 0}
                onClick={() => setPage(page + 1)}
                className="button-secondary"
              >
                Siguiente
              </button>
            </div>
          </div>
        </section>

        <aside className="section-card persons-form-panel">
          <div className="persons-section-header">
            <h2>{editingPersonId !== null ? "Editar persona" : "Nueva persona"}</h2>
            <p className="page-description">
              Completa los datos básicos para la parametrización.
            </p>
          </div>

          <div className="persons-form">
            <input
              type="number"
              placeholder="Documento"
              value={documentId}
              onChange={(e) => setDocumentId(e.target.value)}
              className="input"
              disabled={editingPersonId !== null}
            />

            <input
              type="text"
              placeholder="Nombre completo"
              value={formData.full_name}
              onChange={(e) =>
                setFormData({ ...formData, full_name: e.target.value })
              }
              className="input"
            />

            <input
              type="text"
              placeholder="Rol"
              value={formData.role}
              onChange={(e) =>
                setFormData({ ...formData, role: e.target.value })
              }
              className="input"
            />

            <input
              type="text"
              placeholder="Unidad organizacional"
              value={formData.organizational_unit}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  organizational_unit: e.target.value,
                })
              }
              className="input"
            />

            <input
              type="text"
              placeholder="Unidad gerencial"
              value={formData.management_unit}
              onChange={(e) =>
                setFormData({ ...formData, management_unit: e.target.value })
              }
              className="input"
            />

            <input
              type="text"
              placeholder="Unidad estratégica"
              value={formData.strategic_unit}
              onChange={(e) =>
                setFormData({ ...formData, strategic_unit: e.target.value })
              }
              className="input"
            />

            <div className="persons-form-actions">
              <button onClick={handleSubmit} className="button-primary">
                {editingPersonId !== null ? "Actualizar" : "Crear"}
              </button>

              <button onClick={resetForm} className="button-secondary">
                Limpiar
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Persons;