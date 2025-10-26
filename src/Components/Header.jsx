import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import { Link } from "react-router-dom";

function Header() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" sx={{ backgroundColor: "rgba(125, 42, 36, 1)" }}>
        <Toolbar>
          <IconButton sx={{ color: "white", mr: 1 }}>
            <MenuBookIcon />
          </IconButton>

          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            BookShelf
          </Typography>

          <Button
            component={Link}
            to="/"
            sx={{ color: "white", mr: 2, textTransform: "none" }}
          >
            Home
          </Button>

          <Button
            component={Link}
            to="/shelf"
            sx={{ color: "white", mr: 2, textTransform: "none" }}
          >
            My Shelf
          </Button>

        </Toolbar>
      </AppBar>
    </Box>
  );
}

export default Header;
