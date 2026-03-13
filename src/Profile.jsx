import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css'

function Profile() {
  const [data, setData] = useState(null);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchSingleData() {
      const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
      const result = await response.json();
      setData(result);
    }

    fetchSingleData();
  }, [id]);

  return (
    <div style={{ padding: "20px" }}>
      <button onClick={() => navigate("/")} className="fs-5">Back</button>

      {data && (
        <div
          style={{
            border: "1px solid black",
            padding: "20px",
            marginTop: "20px",
            borderRadius: "10px",
            backgroundColor:"grey",
        
          }}
        >
          <p><b>User ID:</b> {data.userId}</p>
          <p><b>ID:</b> {data.id}</p>
          <p><b>Title:</b> {data.title}</p>
          <p><b>Body:</b> {data.body}</p>
        </div>
      )}
    </div>
  );
}

export default Profile;