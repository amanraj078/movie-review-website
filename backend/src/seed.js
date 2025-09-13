import mongoose from "mongoose";
import Movie from "./models/Movie.js";
import dotenv from "dotenv";
dotenv.config();

const movies = [
    {
        title: "The Dark Knight",
        genre: "Action",
        releaseYear: 2008,
        director: "Christopher Nolan",
        cast: ["Christian Bale", "Heath Ledger"],
        synopsis: "Batman battles the Joker.",
        posterUrl:
            "https://i.pinimg.com/1200x/b7/c8/1a/b7c81aaf567216bb249e994d0df03c45.jpg",
    },
    {
        title: "Interstellar",
        genre: "Sci-Fi",
        releaseYear: 2014,
        director: "Christopher Nolan",
        cast: ["Matthew McConaughey", "Anne Hathaway"],
        synopsis: "A team travels through a wormhole to save humanity.",
        posterUrl:
            "https://i.pinimg.com/1200x/f0/0e/f4/f00ef4ef28062a3ffe32c80cfa039c86.jpg",
    },
    {
        title: "The Matrix",
        genre: "Sci-Fi",
        releaseYear: 1999,
        director: "The Wachowskis",
        cast: ["Keanu Reeves", "Laurence Fishburne"],
        synopsis: "A computer hacker is drawn into a virtual world.",
        posterUrl:
            "https://i.pinimg.com/1200x/64/bb/3b/64bb3bb874ecc9e952ca077f91887c3c.jpg",
    },
    {
        title: "Avatar",
        genre: "Sci-Fi",
        releaseYear: 2009,
        director: "James Cameron",
        cast: ["Sam Worthington", "Zoe Saldana"],
        synopsis: "A paraplegic marine dispatched to the moon.",
        posterUrl:
            "https://i.pinimg.com/736x/85/8e/b8/858eb8b11420441e14ee961ac226a7f1.jpg",
    },
    {
        title: "The Lord of the Rings: The Fellowship of the Ring",
        genre: "Fantasy",
        releaseYear: 2001,
        director: "Peter Jackson",
        cast: ["Elijah Wood", "Viggo Mortensen"],
        synopsis: "A hobbit's quest to destroy the One Ring.",
        posterUrl:
            "https://i.pinimg.com/736x/a9/6a/00/a96a002732d97f46655bb7ed7a616db5.jpg",
    },
    {
        title: "The Godfather",
        genre: "Crime",
        releaseYear: 1972,
        director: "Francis Ford Coppola",
        cast: ["Marlon Brando", "Al Pacino"],
        synopsis: "The aging Don Vito Corleone seeks his son's help.",
        posterUrl:
            "https://i.pinimg.com/736x/3a/2d/34/3a2d34f0a80d0a462ed5b953df963a3e.jpg",
    },
    {
        title: "Pulp Fiction",
        genre: "Crime",
        releaseYear: 1994,
        director: "Quentin Tarantino",
        cast: ["John Travolta", "Samuel L. Jackson"],
        synopsis: "Two mob hitmen in Los Angeles are sentenced to death.",
        posterUrl:
            "https://i.pinimg.com/1200x/89/41/e7/8941e71464be8fe81ade92a86817338e.jpg",
    },
];

mongoose.connect(process.env.MONGO_URI).then(async () => {
    await Movie.deleteMany();
    await Movie.insertMany(movies);
    console.log("Database seeded ✅");
    process.exit();
});
