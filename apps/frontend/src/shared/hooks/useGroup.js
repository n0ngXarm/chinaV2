import { useEffect, useState } from "react";
import { apiService } from "../services/api.service.js";

export function useGroup(groupId) {
  const [group, setGroup] = useState(null);
  const [loading, setLoading] = useState(Boolean(groupId));
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!groupId) return;
    let isMounted = true;
    setLoading(true);
    setError(null);

    apiService
      .getGroupDetail(groupId)
      .then((data) => {
        if (isMounted) {
          setGroup(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (isMounted) {
          setError(err.message);
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [groupId]);

  return { group, loading, error };
}

export default useGroup;
