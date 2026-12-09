import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import axiosClient from '../axiosClient';

export const useEducation = () =>
  useQuery({
    queryKey: ['education'],
    queryFn: async () => (await axiosClient.get('/education')).data,
  });

export const useCreateEducation = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data) => axiosClient.post('/education', data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['education'] });
      toast.success('Education added!');
    },
    onError: (err) => toast.error(err.message),
  });
};

export const useDeleteEducation = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => axiosClient.delete(`/education/${id}`),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['education'] });
      toast.success('Education deleted!');
    },
    onError: (err) => toast.error(err.message),
  });
};