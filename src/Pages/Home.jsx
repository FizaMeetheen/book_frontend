import React from 'react'
import Box from "@mui/material/Box";
import Header from '../Components/Header';
import About from '../Components/About';
import Footer from '../Components/Footer';

function Home() {
    return (
        <>
            <Header />
            {/* HOME */}
            <Box
                sx={{
                    position: "relative",
                    height: "50vh",
                    width: "100%",
                    backgroundImage:
                        "url('https://images.pexels.com/photos/1907785/pexels-photo-1907785.jpeg?cs=srgb&dl=pexels-rickyrecap-1907785.jpg&fm=jpg')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    fontFamily: "'Bungee', sans-serif",
                }}
            >
                <Box
                    sx={{
                        backgroundColor: "rgba(125, 42, 36, 0.6)",
                        backdropFilter: "blur(10px)",
                        WebkitBackdropFilter: "blur(10px)",
                        border: "1px solid rgba(255,255,255,0.2)",
                        borderRadius: "20px",
                        padding: "50px",
                        color: "white",
                        textAlign: "center",
                    }}
                >
                    <h1>Welcome to BookShelf</h1>
                    <p>Explore your favorite books in style!</p>
                </Box>
            </Box>
            {/* ABOUT */}
            <About />
            {/* FOOTER */}
            <Footer />

        </>
    )
}

export default Home