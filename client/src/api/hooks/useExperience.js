import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import axiosClient from '../axiosClient';

export const useExperience = () =>
  useQuery({
    queryKey: ['experience'],
    queryFn: async () => (await axiosClient.get('/experience')).data,
  });

export const useCreateExperience = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data) => axiosClient.post('/experience', data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['experience'] });
      toast.success('Experience added!');
    },
    onError: (err) => toast.error(err.message),
  });
};

export const useDeleteExperience = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => axiosClient.delete(`/experience/${id}`),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['experience'] });
      toast.success('Experience deleted!');
    },
    onError: (err) => toast.error(err.message),
  });
};