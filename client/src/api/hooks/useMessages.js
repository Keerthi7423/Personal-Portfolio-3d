import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import axiosClient from '../axiosClient';

export const useMessages = ({ page = 1, limit = 10, search = '', read } = {}) =>
  useQuery({
    queryKey: ['messages', { page, limit, search, read }],
    queryFn: async () => {
      const params = { page, limit };
      if (search) params.search = search;
      if (read !== undefined) params.read = read;
      return await axiosClient.get('/messages', { params });
    },
  });

export const useToggleMessageRead = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => axiosClient.put(`/messages/${id}/read`),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['messages'] });
      toast.success('Message status updated');
    },
    onError: (err) => toast.error(err.message),
  });
};

export const useDeleteMessage = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => axiosClient.delete(`/messages/${id}`),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['messages'] });
      toast.success('Message deleted');
    },
    onError: (err) => toast.error(err.message),
  });
};