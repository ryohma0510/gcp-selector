import { useState, useEffect } from 'react';
import listProjects from '../utils/projects/ListProject';

export const useProjects = () => {
  const [projectIds, setProjectIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchProjects = async () => {
    try {
      const projects = await listProjects();
      setProjectIds(projects);
    } catch (error) {
      console.error('Failed to load projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const refetch = async () => {
    setLoading(true);
    await fetchProjects();
  };

  useEffect(() => {
    listProjects()
      .then(setProjectIds)
      .catch(error => console.error('Failed to load projects:', error))
      .finally(() => setLoading(false));
  }, []);

  return {
    projectIds,
    loading,
    refetch,
  };
};
