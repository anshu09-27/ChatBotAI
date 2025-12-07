import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import {
  Box,
  Typography,
  useTheme,
  useMediaQuery,
  TextField,
  Button,
  Alert,
  Collapse,
  Card,
} from "@mui/material";

const ScifiImage = () => {
  const theme = useTheme();
  const isNotMobile = useMediaQuery("(min-width: 1000px)");

  const [text, setText] = useState("");
  const [image, setImage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post("/api/v1/openai/scifi-image", { prompt: text });
      console.log("API Response:", data);
      setImage(data.imageUrl); // << FIXED
    } catch (err) {
      console.log("ERROR:", err);
      const msg =
        err.response?.data?.error || err.message || "Something went wrong";
      setError(msg);

      setTimeout(() => setError(""), 5000);
    }
  };

  return (
    <Box
      width={isNotMobile ? "40%" : "80%"}
      p="2rem"
      m="2rem auto"
      borderRadius={5}
      sx={{ boxShadow: 5 }}
      bgcolor={theme.palette.background.alt}
    >
      <Collapse in={!!error}>
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      </Collapse>

      <form onSubmit={handleSubmit}>
        <Typography variant="h3">Scifi Image</Typography>

        <TextField
          placeholder="Enter prompt for image"
          multiline
          required
          margin="normal"
          fullWidth
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <Button
          type="submit"
          fullWidth
          variant="contained"
          size="large"
          sx={{ color: "white", mt: 2 }}
        >
          Submit
        </Button>

        <Typography mt={2}>
          Not this tool? <Link to="/">GO BACK</Link>
        </Typography>
      </form>

      <Card
        sx={{
          mt: 4,
          border: 1,
          boxShadow: 0,
          height: "500px",
          borderRadius: 5,
          borderColor: "grey.400",
          bgcolor: "background.default",
          overflowY: "auto",
        }}
      >
        {image ? (
          <Box sx={{ display: "flex", justifyContent: "center", my: 3 }}>
            <img src={image} alt="Sci-Fi" style={{ maxWidth: "90%" }} />
          </Box>
        ) : (
          <Typography
            variant="h5"
            sx={{
              textAlign: "center",
              verticalAlign: "middle",
              lineHeight: "450px",
              color: "grey.500",
            }}
          >
            Your Sci-Fi Image Will Appear Here...
          </Typography>
        )}
      </Card>
    </Box>
  );
};

export default ScifiImage;
