import React, { useState } from "react";
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { Button } from "@mui/material";
import { Link } from "react-router-dom";
import Cards from "../Components/Cards";

function Shelf() {
    const [books,setBooks] = useState([])

  return (
    <>
      <Header />
      <Box
        sx={{
          textAlign: "center",
          p: 5,
          minHeight: "30vh",
          backgroundImage: "url('https://pfitzner.com.au/uploads/_resized/bookshelves/_2000xAUTO_crop_center-center_80_none_ns/2637/Sampson-Bookcase-1440x900px-2.jpeg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
        }}
      >
        <Box
          sx={{
            backgroundColor: "rgba(125, 42, 36, 0.6)",
            borderRadius: "20px",
            p: 5,
          }}
        >
          <Typography variant="h3" sx={{ mb: 2, color: "#fff" }}>
            My Shelf
          </Typography>
          <Typography variant="body1" sx={{ mb: 3 }}>
            Here you can view and manage your favorite books!
          </Typography>

          <Button
            component={Link}
            to="/add-book"
            variant="contained"
            sx={{
              backgroundColor: "#7d2a24",
              color: "white",
              "&:hover": {
                backgroundColor: "white",
                color: "#7d2a24",
              },
            }}
          >
            Add Book
          </Button>
        </Box>
      </Box>
      <Cards/>
      <Footer />
    </>
  );
}

export default Shelf;
