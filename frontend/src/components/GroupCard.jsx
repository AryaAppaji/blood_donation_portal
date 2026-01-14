import { useEffect, useState } from "react";
import api from "axios";

export default function GroupCard({ group }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const fetchCount = async () => {
      try {
        const response = await api.get("http://localhost:8000/donar-count", {
          params: { group },
        });
        setCount(response.data.donar_count);
      } catch (error) {
        console.error("Failed to fetch count", error);
      }
    };

    fetchCount();
  }, [group]);

  return (
    <div className="card text-center bg-danger text-white mb-3 rounded-4">
      <div className="card-body">
        <h1 className="card-title">{group}</h1>
        <p className="card-text">
          Available Donars: {count ?? 0}
        </p>
      </div>
    </div>
  );
}
