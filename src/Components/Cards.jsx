import React, { useEffect, useState } from "react";
import Card from "@mui/material/Card";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import Rating from "@mui/material/Rating";
import { Link } from "react-router-dom";
import { deleteBookAPI, editBookAPI, getBookAPI } from "../service/allAPI";
import { Dialog } from "@mui/material";
import Edit from "./Edit";

function Cards() {

    const [books, setBooks] = useState([])

    //to display books
    const getBook = async () => {
        const result = await getBookAPI()
        console.log(result.data)
        setBooks(result.data);
    }
    useEffect(() => {
        getBook()
    }, [])

    const [editOpen, setEditOpen] = useState(false);  // to open the edit modal
    const [selectedBook, setSelectedBook] = useState(null); // book beign edited

    const handleEdit = (book) => {
        setSelectedBook(book); //call when edit button clicked and can prefill the fields of the specific book u wamt to edit
        setEditOpen(true)
    }

    const handleClose = () => {
        setEditOpen(false)
        setSelectedBook(null)
    }

    // Update book in the list after editing
    const handleSave = (updatedBook) => {
        setBooks((prevBooks) =>
            prevBooks.map((b) => (b.id === updatedBook.id ? updatedBook : b))
        );
        handleClose();
    };

    const deleteBook = async (id) => {
        alert("Are you sure you want to delete the book?")
        const result = await deleteBookAPI(id)
        console.log(result)
        getBook()
    }


    return (
        <>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
                {books.map((book, index) => (
                    <Card key={book.id ? book.id : index}
                        sx={{
                            m: 4,
                            width: 280,
                            borderRadius: "20px",
                            overflow: "hidden",
                            boxShadow: "0 6px 12px rgba(0,0,0,0.2)",
                            transition: "transform 0.3s, box-shadow 0.3s",
                            "&:hover": {
                                transform: "translateY(-5px)",
                                boxShadow: "0 10px 20px rgba(0,0,0,0.3)",
                            },
                        }}
                    >

                        {/* Book Image */}
                        <CardMedia
                            component="img"
                            image={book.image || "https://via.placeholder.com/280x350?text=No+Image"}
                            alt={book.title}
                            sx={{
                                height: 350,
                                objectFit: "cover", 
                                width: "100%",
                                backgroundColor: "#f0f0f0",
                            }}
                        />


                        {/* Book Details */}
                        <CardContent>
                            <Typography gutterBottom variant="h6" sx={{ fontWeight: "bold", color: "#7d2a24" }}>
                                {book.title}
                            </Typography>

                            {/* Rating */}
                            <Rating name="read-only" value={4} readOnly size="small" sx={{ mb: 1 }} />

                            <Typography variant="body2" color="text.secondary">
                                <strong>Author:</strong> {book.author}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                <strong>Published:</strong> {book.published}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                <strong>Genre:</strong> {book.genre}
                            </Typography>
                        </CardContent>


                        {/* Action Buttons */}
                        <CardActions sx={{ justifyContent: "space-between" }}>
                            {/* Edit Button */}
                            <Button onClick={() => handleEdit(book)}
                                size="small"
                                variant="outlined"
                                sx={{ color: "#7d2a24", borderColor: "#7d2a24", "&:hover": { backgroundColor: "#f5f5f5" } }}
                            >
                                Edit
                            </Button>

                            {/* Delete Button */}
                            <Button onClick={() => deleteBook(book.id)}
                                size="small"
                                variant="outlined"
                                sx={{ color: "#7d2a24", borderColor: "#7d2a24", "&:hover": { backgroundColor: "#f5f5f5" } }}
                            >
                                Delete
                            </Button>
                        </CardActions>
                    </Card>
                ))}

            </div>
            {/* Edit Modal */}
            <Dialog open={editOpen} onClose={handleClose} maxWidth="sm" fullWidth>
                {selectedBook && <Edit book={selectedBook} onSave={handleSave} />}
            </Dialog>

        </>
    );
}

export default Cards;
