import React, { useEffect, useState } from 'react';
import { Box, TextField, Button, Typography, Rating } from "@mui/material";

function Edit({ book, onSave }) {
    const [editedBook, setEditedBook] = useState(book);

    useEffect(() => {
        if (book)
            setEditedBook(book); // prefill fields 
    }, [book]);

    const handleSave = () => {
        onSave(editedBook);
    };

    return (
        <Box sx={{ p: 4 }}>
            <Typography variant="h5" sx={{ mb: 2 }}>Edit Book</Typography>
            <TextField
                fullWidth
                label="Title"
                value={editedBook.title}
                onChange={e => setEditedBook({ ...editedBook, title: e.target.value })}
                sx={{ mb: 2 }}
            />
            <TextField
                fullWidth
                label="Author"
                value={editedBook.author}
                onChange={e => setEditedBook({ ...editedBook, author: e.target.value })}
                sx={{ mb: 2 }}
            />
            <TextField
                fullWidth
                label="Published"
                value={editedBook.published}
                onChange={e => setEditedBook({ ...editedBook, published: e.target.value })}
                sx={{ mb: 2 }}
            />
            <TextField
                fullWidth
                label="Genre"
                value={editedBook.genre}
                onChange={e => setEditedBook({ ...editedBook, genre: e.target.value })}
                sx={{ mb: 2 }}
            />
            <TextField
                fullWidth
                label="Image URL"
                value={editedBook.image}
                onChange={e => setEditedBook({ ...editedBook, image: e.target.value })}
                sx={{ mb: 2 }}
            />
            <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                <Typography sx={{ mr: 1 }}>Rating:</Typography>
                <Rating
                    name="rating"
                    value={editedBook.rating}
                    onChange={(e, newValue) => setEditedBook({ ...editedBook, rating: newValue })}
                />
            </Box>
            <Button onClick={handleSave} variant="contained" sx={{ backgroundColor: "#7d2a24" }}>Save Changes</Button>
        </Box>
    );
}

export default Edit;
