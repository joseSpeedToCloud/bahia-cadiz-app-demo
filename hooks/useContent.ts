import { useQuery } from '@tanstack/react-query';
import { fetchEventos, fetchEvento, fetchPlayas, fetchPlaya, fetchRutas, fetchRuta } from '../services/api';

const staleTime = 5 * 60 * 1000;

export const useEventos = () => useQuery({ queryKey: ['eventos'], queryFn: fetchEventos, staleTime });
export const useEvento = (id: string) =>
  useQuery({ queryKey: ['evento', id], queryFn: () => fetchEvento(id), enabled: !!id });

export const usePlayas = () => useQuery({ queryKey: ['playas'], queryFn: fetchPlayas, staleTime });
export const usePlaya = (id: string) =>
  useQuery({ queryKey: ['playa', id], queryFn: () => fetchPlaya(id), enabled: !!id });

export const useRutas = () => useQuery({ queryKey: ['rutas'], queryFn: fetchRutas, staleTime });
export const useRuta = (id: string) =>
  useQuery({ queryKey: ['ruta', id], queryFn: () => fetchRuta(id), enabled: !!id });
