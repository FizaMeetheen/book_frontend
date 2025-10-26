import React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import FavoriteIcon from "@mui/icons-material/Favorite";
import BookIcon from "@mui/icons-material/Book";
import EmojiObjectsIcon from "@mui/icons-material/EmojiObjects";
import { Link } from "react-router-dom";

function About() {
  const advantages = [
    { text: "Connect with your favorite genres", icon: <BookIcon /> },
    { text: "Organize your personal library", icon: <MenuBookIcon /> },
    { text: "Discover recommended books", icon: <EmojiObjectsIcon /> },
    { text: "Share collections with friends", icon: <FavoriteIcon /> },
  ];

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "stretch",
        flexWrap: "wrap",
        padding: "50px 20px",
        fontFamily: "'Bungee', sans-serif",
        backgroundColor: "#f5f5f5",
      }}
    >
      {/* Text + Advantages Section */}
      <Box
        sx={{
          flex: "1 1 400px",
          position: "relative",
          borderRadius: "20px",
          padding: "30px",
          margin: "10px",
          color: "white",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-start",
          backgroundImage:
            "url('https://browncowenglish.com/wp-content/uploads/2021/02/WhatsAppImage2021-02-02at11_14_27_4abef2e1146ee4db04e05f1a242bf54f_2000.jpeg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          overflow: "hidden",
        }}
      >
        {/* Overlay for readability */}
        <Box
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(125, 42, 36, 0.7)",
            borderRadius: "20px",
            zIndex: 1,
          }}
        />

        {/* Content */}
        <Box sx={{ position: "relative", zIndex: 2 }}>
          <Typography variant="h4" sx={{ mb: 3, textAlign: "center" }}>
            ABOUT US
          </Typography>
          <Typography variant="body1" sx={{ mb: 3, lineHeight: 1.8 }}>
            Welcome to BookShelf! We are passionate about connecting readers
            with their favorite books. Explore, organize, and share your
            personal library with ease. Whether you’re a casual reader or a
            book enthusiast, BookShelf makes your reading experience enjoyable
            and engaging.
          </Typography>

          {/* Advantages Grid */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
              gap: 15,
              mt: 2,
            }}
          >
            {advantages.map((adv, index) => (
              <Box
                key={index}
                sx={{
                  backgroundColor: "rgba(255, 255, 255, 0.1)",
                  borderRadius: "15px",
                  padding: "20px",
                  textAlign: "center",
                  fontSize: "0.9rem",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 4px 6px rgba(0,0,0,0.2)",
                  transition: "transform 0.3s, box-shadow 0.3s",
                  "&:hover": {
                    transform: "translateY(-5px)",
                    boxShadow: "0 8px 16px rgba(0,0,0,0.3)",
                  },
                }}
              >
                <Box sx={{ mb: 1 }}>{adv.icon}</Box>
                {adv.text}
              </Box>
            ))}
          </Box>
        </Box>
      </Box>

      {/* Image Section */}
      <Box
        sx={{
          flex: "1 1 400px",
          margin: "10px",
          borderRadius: "20px",
          overflow: "hidden",
          position: "relative",
          boxShadow: "0 8px 16px rgba(0,0,0,0.3)",
        }}
      >
        <img
          src="https://www.rd.com/wp-content/uploads/2025/01/24-Best-Romance-Novels-Picked-by-Romance-Bookstore-Owners_FT.jpg"
          alt="Books"
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />

        {/* Button Overlay */}
        <Button component={Link} to="/shelf"
          variant="contained"
          sx={{
            position: "absolute",
            bottom: "20px",
            left: "50%",
            height : '50px',
            transform: "translateX(-50%)",
            backgroundColor: "rgba(125, 42, 36, 0.9)",
            color: "white",
            fontWeight: "bold",
            "&:hover": {
              backgroundColor: "white",
              color : "rgba(125, 42, 36, 1)",
            },
          }}
        >
          Click to explore our books!
        </Button>
      </Box>
    </Box>
  );
}

export default About;
