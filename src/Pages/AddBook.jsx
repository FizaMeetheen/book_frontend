import React, { useState } from "react";
import { Box, TextField, Button, Typography, Rating } from "@mui/material";
import { addBookAPI } from "../service/allAPI";
import Header from "../Components/Header";
import Swal from 'sweetalert2';

function AddBook() {

    //to add new book
    const [book, setBook] = useState({
        title: "",
        author: "",
        published: "",
        genre: "",
        image: "",
        rating: 0,
    })


    const handleAddBook = async (e) => {
        e.preventDefault();
        const { title, author, published } = book;
        if (title && author && published) {
            const result = await addBookAPI(book);
            console.log(result)
            if (result.status >= 200 && result.status <= 299) {
                Swal.fire({
                    title: "Success!",
                    text: "Book Added Successfully!",
                    icon: "success",
                    confirmButtonText: 'Back'
                });
                setBook({ title: "", author: "", published: "", genre: "", image: "", rating: 0 });

            } else {
                Swal.fire({
                    icon: "Error",
                    title: "Oops...Error in adding",
                    text: "Something went wrong!",
                });
            }
        }
    };


    return (
        <>
            <Header />
            <Box
                sx={{
                    minHeight: "100vh",
                    backgroundImage:
                        "url('https://collegeinfogeek.com/wp-content/uploads/2018/11/Essential-Books.jpg')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    p: 2,
                }}
            >
                <Box
                    sx={{
                        maxWidth: 500,
                        width: "100%",
                        p: 4,
                        boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
                        borderRadius: "20px",
                        backgroundColor: "rgba(255, 255, 255, 0.9)", // slightly transparent so bg shows
                    }}
                >
                    <Typography
                        variant="h4"
                        textAlign="center"
                        sx={{ color: "#7d2a24", mb: 4 }}
                    >
                        Add a New Book
                    </Typography>

                    <form>
                        <TextField fullWidth label="Title" name="title" value={book.title} onChange={(e) => setBook({ ...book, title: e.target.value })} sx={{ mb: 2 }} />
                        <TextField fullWidth label="Author" name="author" value={book.author} onChange={(e) => setBook({ ...book, author: e.target.value })} sx={{ mb: 2 }} />
                        <TextField
                            fullWidth
                            label="Published Year"
                            name="published" value={book.published} onChange={(e) => setBook({ ...book, published: e.target.value })}
                            sx={{ mb: 2 }}
                        />
                        <TextField fullWidth label="Genre" name="genre" value={book.genre} onChange={(e) => setBook({ ...book, genre: e.target.value })} sx={{ mb: 2 }} />
                        <TextField
                            fullWidth
                            label="Image URL"
                            name="image" value={book.image} onChange={(e) => setBook({ ...book, image: e.target.value })}
                            sx={{ mb: 2 }}
                        />

                        {/* Rating Field */}
                        <Box sx={{ mb: 3 }}>
                            <Typography sx={{ mb: 1 }}>Rating:</Typography>
                            <Rating
                                name="rating"
                                value={book.rating}
                                onChange={(e, newValue) => setBook({ ...book, rating: newValue })}
                            />
                        </Box>

                        <Button onClick={handleAddBook} type="button"
                            variant="contained"
                            fullWidth
                            sx={{
                                backgroundColor: "#7d2a24",
                                color: "white",
                                "&:hover": { backgroundColor: "#5b1c18" },
                            }}
                        >
                            Add Book
                        </Button>
                    </form>
                </Box>
            </Box>
        </>
    );
}

export default AddBook;
