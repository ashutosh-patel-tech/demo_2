import Layout from "../components/Layout";
import { Typography, Button, Box } from "@mui/material";
import Link from "next/link";

export default function SuccessPage() {
  return (
    <Layout title="Success">
      <Box sx={{ textAlign: "center", mt: 6 }}>
        <Typography variant="h4" gutterBottom>
          🎉 Thank you for your feedback!
        </Typography>

        <Typography paragraph>
          We appreciate your time. Your feedback has been submitted successfully.
        </Typography>

        <Link href="/" style={{ textDecoration: "none" }}>
          <Button variant="contained" sx={{ mt: 2 }}>
            Send Another Feedback
          </Button>
        </Link>
      </Box>
    </Layout>
  );
}
