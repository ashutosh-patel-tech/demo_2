import { useState } from "react";
import { TextField, Button, Select, MenuItem, Box, Typography } from "@mui/material";
import { Feedback } from "../types/feedback";
import { useRouter } from "next/router";

export default function FeedbackForm() {
  const router = useRouter();

  const [form, setForm] = useState<Feedback>({
    name: "",
    email: "",
    category: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | any
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const res = await fetch("/api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    setLoading(false);

    if (res.ok) {
      router.push("/success");
    }
  };

  return (
    <Box sx={{ maxWidth: 500, mx: "auto" }}>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Send Us Your Feedback
      </Typography>

      <form onSubmit={handleSubmit}>
        <TextField
          label="Name"
          name="name"
          fullWidth
          margin="normal"
          value={form.name}
          onChange={handleChange}
        />

        <TextField
          label="Email"
          name="email"
          fullWidth
          type="email"
          margin="normal"
          value={form.email}
          onChange={handleChange}
        />

        <Select
          name="category"
          displayEmpty
          fullWidth
          sx={{ my: 2 }}
          value={form.category}
          onChange={handleChange}
        >
          <MenuItem value="">Select Category</MenuItem>
          <MenuItem value="Bug Report">Bug Report</MenuItem>
          <MenuItem value="Feature Request">Feature Request</MenuItem>
          <MenuItem value="Other Feedback">Other Feedback</MenuItem>
        </Select>

        <TextField
          label="Message"
          name="message"
          multiline
          rows={4}
          fullWidth
          margin="normal"
          value={form.message}
          onChange={handleChange}
        />

        <Button variant="contained" fullWidth sx={{ mt: 2 }} type="submit">
          {loading ? "Submitting..." : "Submit Feedback"}
        </Button>
      </form>
    </Box>
  );
}
