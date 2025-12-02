import api from './api';

const ProjectService = {
    // Obtiene un proyecto por ID
    obtenerProyecto: async (id) => {
        const response = await api.post(`/example/project?projectid=${id}`);
        return response.data;
    }
};

export default ProjectService;
