import { useMemo, useState } from "react";
import { uploadExcel } from "../api/excelService";
import "../styles/uploadExcel.css";

type UploadMessageType = "success" | "error" | "warning";

const UploadExcel = () => {
  const [file, setFile] = useState<File | null>(null);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<UploadMessageType>("success");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const selectedFileName = useMemo(() => {
    return file ? file.name : "Ningún archivo seleccionado";
  }, [file]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0] ?? null;
    setFile(selectedFile);
    setMessage("");
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!file) {
      setMessage("Selecciona un archivo Excel antes de continuar.");
      setMessageType("warning");
      return;
    }

    try {
      setIsSubmitting(true);
      await uploadExcel(file);
      setMessage("Archivo procesado correctamente.");
      setMessageType("success");
      setFile(null);
    } catch (error) {
      console.error("Error al subir archivo", error);
      setMessage("Ocurrió un error al procesar el archivo.");
      setMessageType("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="page-shell">
      <div className="page-header">
        <span className="page-eyebrow">Archivo / Importación</span>
        <h1 className="page-title">Cargar archivo Excel</h1>
        <p className="page-description">
          Importa autorizaciones desde un archivo Excel con formato válido.
        </p>
      </div>

      <section className="upload-page">
        <h2 className="upload-title">Selecciona el archivo</h2>

        <form onSubmit={handleSubmit} className="upload-form">
          <label className="file-input-wrapper">
            <input
              type="file"
              accept=".xlsx,.xls"
              onChange={handleFileChange}
            />
            <span className="file-label">Haz clic para seleccionar un archivo Excel</span><br />
            <span className="file-name">{selectedFileName}</span>
          </label>

          <button type="submit" className="upload-button" disabled={isSubmitting}>
            {isSubmitting ? "Procesando..." : "Subir archivo"}
          </button>
        </form>

        {message && (
          <div className={`upload-message ${messageType}`}>
            {message}
          </div>
        )}
      </section>
    </div>
  );
};

export default UploadExcel;