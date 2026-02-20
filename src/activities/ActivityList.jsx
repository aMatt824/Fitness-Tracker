import { useAuth } from "../auth/AuthContext";
import { deleteActivity } from "../api/activities";


export default function ActivityList({ activities, syncActivities }) {
  const {token} = useAuth();

  const handleDelete = async (id) => {
  try{
    await deleteActivity(id, token);
    await syncActivities();
  } catch (err){
    alert(err.message);
  } 
  };

  return (
    <ul>
      {activities.map((activity) => (
        <li key={activity.id}>{activity.name}
        
       {token && (
         <button onClick={() => handleDelete(activity.id)}>
          Delete
         </button>
)}
   </li>
      ))}
    </ul>
  );

}

