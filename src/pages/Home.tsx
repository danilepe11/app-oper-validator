import { useEffect, useState, useMemo } from "react";
import "../styles/home.css";
import { getLogCount, getLogs } from "../api/logService";
import type { MealLog } from "../api/logService";

const Home = () => {
  // ============================
  // STATES
  // ============================
  const [count, setCount] = useState<number>(0);
  const [logs, setLogs] = useState<MealLog[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  const [date, setDate] = useState("");
  const [personId, setPersonId] = useState("");

  const today = new Date().toISOString().split("T")[0];

  // ============================
  // FETCH COUNT
  // ============================
  const fetchCount = async () => {
    try {
      const data = await getLogCount(today);
      setCount(data.total);
    } catch (error) {
      console.error("Error cargando contador", error);
    }
  };

  // ============================
  // FETCH LOGS
  // ============================
  const fetchLogs = async (filters?: { date?: string; personId?: string }) => {
    try {
      setLoading(true);

      const response = await getLogs(
        1,
        20,
        filters?.date ?? date,
        filters?.personId ?? personId
      );

      setLogs(response.items);
      setTotal(response.total);
    } catch (error) {
      console.error("Error cargando logs", error);
    } finally {
      setLoading(false);
    }
  };

  // ============================
  // HANDLERS
  // ============================
  const handleSearch = () => {
    fetchLogs();
  };

  const handleClear = () => {
    setDate("");
    setPersonId("");
    fetchLogs({ date: "", personId: "" });
  };

  // ============================
  // INDICADORES ESTRATÉGICOS
  // ============================
  const peakHour = useMemo(() => {
    if (!logs.length) return "-";
    const hours: Record<string, number> = {};
    logs.forEach((log) => {
      const hour = new Date(log.check_time).getHours();
      hours[hour] = (hours[hour] || 0) + 1;
    });
    return Object.entries(hours).sort((a, b) => b[1] - a[1])[0][0] + ":00";
  }, [logs]);

  const uniqueUsers = useMemo(() => {
    return new Set(logs.map((l) => l.person_id)).size;
  }, [logs]);

  // ============================
  // ALERTAS INTELIGENTES
  // ============================
  const alertMessage = useMemo(() => {
    if (count > 300) return "⚠ Alta demanda hoy";
    if (count === 0) return "⚠ No hay registros hoy";
    return "Operación normal";
  }, [count]);

  // ============================
  // EXPORTAR REPORTE
  // ============================
  const exportReport = () => {
    const csvContent =
      "data:text/csv;charset=utf-8," +
      logs.map((l) => `${l.id},${l.person_id},${l.date}`).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "reporte_almuerzos.csv");
    document.body.appendChild(link);
    link.click();
  };

  // INIT
  useEffect(() => {
    fetchCount();
    fetchLogs();
  }, []);

  return (
    <div className="home-container">
      {/* ALERTA */}
      <div className="alert-box">{alertMessage}</div>
      {/* INDICADORES */}
      <div className="indicators">
        <div className="card">
          <h3>Almuerzos hoy</h3>
          <div className="counter-number">{count}</div>
        </div>
        <div className="card">
          <h3>Usuarios únicos</h3>
          <div className="counter-number">{uniqueUsers}</div>
        </div>
        <div className="card">
          <h3>Hora pico</h3>
          <div className="counter-number">{peakHour}</div>
        </div>
      </div>
      {/* FILTROS */}
      <div className="card">
        <div className="filters">
          <input
            type="text"
            placeholder="Documento"
            value={personId}
            onChange={(e) => setPersonId(e.target.value)}
            className="input"
          />
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="input"
          />
          <button onClick={handleSearch} className="button-primary">
            Buscar
          </button>
          <button onClick={handleClear} className="button-secondary">
            Limpiar
          </button>
          <button onClick={exportReport} className="button-secondary">
            Exportar CSV
          </button>
        </div>
      </div>
      {/* TABLA */}
      <div className="table-container">
        <h3>Total registros: {total}</h3>
        {loading ? (
          <p>Cargando...</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Cédula</th>
                <th>Fecha de reclamación</th>
                <th>Hora</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((log) => (
                <tr key={log.id}>
                  <td>{log.id}</td>
                  <td>{log.person_id}</td>
                  <td>{log.date}</td>
                  <td>
                    {new Date(log.check_time).toLocaleTimeString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Home;