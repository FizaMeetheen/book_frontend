import React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import InstagramIcon from "@mui/icons-material/Instagram";

function Footer() {
  return (
    <Box
      sx={{
        mt: 5,
        p: 5,
        backgroundImage:
          "url('https://images.squarespace-cdn.com/content/v1/63bc8d81235f34231fcee683/63b33ccb-cd9d-4f2f-8753-869a0a119ecf/AdobeStock_270967698.jpeg')", 
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        color: "white",
        fontFamily: "'Bungee', sans-serif",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Overlay to make text readable */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(125, 42, 36, 0.7)",
          zIndex: 1,
        }}
      />

      {/* Content */}
      <Box sx={{ position: "relative", zIndex: 2 }}>
        <Typography variant="h5" sx={{ mb: 2 }}>
          BookShelf
        </Typography>

        <Typography variant="body1" sx={{ mb: 3, lineHeight: 1.8 }}>
          Your personal library hub – discover, organize, and share your favorite
          books.
        </Typography>

        <Box sx={{ display: "flex", justifyContent: "center", gap: 2, mb: 3 }}>
          <IconButton sx={{ color: "white" }}>
            <FacebookIcon />
          </IconButton>
          <IconButton sx={{ color: "white" }}>
            <TwitterIcon />
          </IconButton>
          <IconButton sx={{ color: "white" }}>
            <InstagramIcon />
          </IconButton>
        </Box>

        <Typography variant="body2">
          &copy; {new Date().getFullYear()} BookShelf. All rights reserved.
        </Typography>
      </Box>
    </Box>
  );
}

export default Footer;
