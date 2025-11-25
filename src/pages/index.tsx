// import Layout from "@/components/Layout";
// import FeedbackForm from "@/components/FeedbackForm";

// export default function Home() {
//   return (
// <>
//  <Layout title="Home">
//       <FeedbackForm />
//     </Layout>
// </>
//   );
// }



import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Grid,
  CircularProgress,
  Button,
  Box,
} from "@mui/material";

type User = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  image: string;
};

export default function UserList() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const res = await fetch("https://dummyjson.com/users");
        const data = await res.json();
        setUsers(data.users); // { users: [] }
      } catch (err) {
        console.error("Error fetching users:", err);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  const handleDelete = (id: number) => {
    setUsers(users.filter((u) => u.id !== id)); // frontend delete only
  };

  const handleUpdate = (id: number) => {
    alert("Open Update Form for User ID: " + id);
  };

  if (loading) {
    return (
      <Typography align="center" sx={{ mt: 4 }}>
        <CircularProgress />
      </Typography>
    );
  }

  return (
    <Grid container spacing={2} sx={{ mt: 2 }}>
      {users.map((user) => (
        <Grid item xs={12} md={4} key={user.id}>
          <Card sx={{ height: "100%" }}>
            <CardMedia
              component="img"
              height="180"
              image={user.image}
              alt={user.firstName}
            />

            <CardContent>
              <Typography variant="h6" sx={{ mb: 1 }}>
                {user.firstName} {user.lastName}
              </Typography>

              <Typography variant="body2" color="text.secondary">
                {user.email}
              </Typography>

              <Box sx={{ mt: 2, display: "flex", gap: 1 }}>
                <Button
                  variant="contained"
                  color="primary"
                  onClick={() => handleUpdate(user.id)}
                >
                  Update
                </Button>

                <Button
                  variant="outlined"
                  color="error"
                  onClick={() => handleDelete(user.id)}
                >
                  Delete
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}
