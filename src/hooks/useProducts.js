import { useState, useEffect } from 'react';
import supabase from '../lib/supabase';

function useQuery(run, deps) {
  const [state, setState] = useState({ data: null, loading: true, error: null });

  useEffect(() => {
    let ignore = false;
    setState((s) => ({ ...s, loading: true }));
    run().then(({ data, error }) => {
      if (!ignore) setState({ data, loading: false, error: error?.message ?? null });
    });
    return () => {
      ignore = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return state;
}

export function useProducts() {
  const { data, loading, error } = useQuery(
    () => supabase.from('products').select('*').order('created_at', { ascending: false }),
    []
  );
  return { products: data ?? [], loading, error };
}

export function useProduct(id) {
  const { data, loading, error } = useQuery(
    () => supabase.from('products').select('*').eq('id', id).single(),
    [id]
  );
  return { product: data, loading, error };
}
