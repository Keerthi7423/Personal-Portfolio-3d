import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import axiosClient from '../axiosClient';

export const useProfile = () =>
  useQuery({
    queryKey: ['profile'],
    queryFn: async () => (await axiosClient.get('/profile')).data,
  });

export const useUpdateProfile = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (formData) => axiosClient.put('/profile', formData),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['profile'] });
      toast.success('Profile updated!');
    },
    onError: (err) => toast.error(err.message),
  });
};