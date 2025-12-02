import { useState } from 'react';
import ProjectService from '../services/ProjectService';

// PrimeReact
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import { Card } from 'primereact/card';

const HomePage = () => {
  const [proyectos, setProyectos] = useState([]);
  const [loading, setLoading] = useState(false);

  // Carga un proyecto y lo adapta al formato de tabla
  const cargarDatos = async () => {
    setLoading(true);
    try {
      const data = await ProjectService.obtenerProyecto(1);
      setProyectos([data]); // Convertimos el objeto en array para la tabla
    } catch (error) {
      console.error("Error al cargar datos:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4">
      <h2 style={{ marginBottom: '20px' }}>Dashboard</h2>

      <Card title="Resumen de Proyectos" style={{ marginBottom: '2em' }}>
        <p className="m-0" style={{ marginBottom: '15px' }}>
          Prueba de conexión con servicio Java para obtener datos de proyectos.
        </p>

        <Button
          label="Consultar Servicio Java"
          icon="pi pi-refresh"
          loading={loading}
          onClick={cargarDatos}
        />
      </Card>

      <div className="card">
        <DataTable
          value={proyectos}
          tableStyle={{ minWidth: '50rem' }}
          showGridlines
          stripedRows
        >
          <Column field="id" header="ID Proyecto" sortable style={{ width: '25%' }} />
          <Column field="name" header="Nombre del Proyecto" sortable style={{ width: '25%' }} />

          <Column
            header="Estatus"
            body={() => (
              <span style={{ color: 'green', fontWeight: 'bold' }}>
                ACTIVO
              </span>
            )}
          />

          <Column
            header="Acciones"
            body={() => <Button icon="pi pi-search" rounded text />}
          />
        </DataTable>
      </div>
    </div>
  );
};

export default HomePage;
