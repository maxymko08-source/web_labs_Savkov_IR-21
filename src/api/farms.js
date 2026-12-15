import axios from 'axios';
import { useEffect, useState } from 'react';

const api = axios.create({ baseURL: process.env.REACT_APP_API_URL || '/api' });

export async function getFarms(signal, params) {
  const response = await api.get('/farms', { params, signal });
  return response.data;
}

export async function getFarm(id, signal) {
  const response = await api.get(`/farms/${encodeURIComponent(id)}`, { signal });
  return response.data;
}

export function useFarmRequest(request) {
  const [result, setResult] = useState(null);
  useEffect(() => {
    const controller = new AbortController();
    request(controller.signal).then(data => {
      if (!controller.signal.aborted) setResult({ request, data });
    }).catch(error => {
      if (!controller.signal.aborted) setResult({ request, error });
    });
    return () => controller.abort();
  }, [request]);
  return result?.request === request ? result : {};
}
