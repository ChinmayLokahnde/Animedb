import pool from "../db/animedb.js";

export async function getAllAnimeFromDb() {
    const result = await pool.query("SELECT * FROM anime");

    return result.rows;
}

export async function findAnimeById(id) {
    const animeResult = await pool.query(
        "SELECT * FROM anime WHERE id = $1",
        [id]
    );

    if (animeResult.rows.length === 0) {
        return null;
    }

    const anime = animeResult.rows[0];

    const genresResult = await pool.query(
        `
        SELECT genres.id, genres.name
        FROM genres
        JOIN anime_genres
        ON genres.id = anime_genres.genre_id
        WHERE anime_genres.anime_id = $1
        `,
        [id]
    );

    const studiosResult = await pool.query(
        `
        SELECT studios.id, studios.name
        FROM studios
        JOIN anime_studios
        ON studios.id = anime_studios.studio_id
        WHERE anime_studios.anime_id = $1
        `,
        [id]
    );

    return {
        ...anime,
        genres: genresResult.rows,
        studios: studiosResult.rows
    };
}



export async function findAnimeAiring() {
    const result = await pool.query("SELECT * FROM anime WHERE status = 'Currently Airing'");

    return result.rows;
}

export async function findFinishedAnime() {
    const result = await pool.query("SELECT * FROM anime WHERE status = 'Finished Airing'");

    return result.rows;
}

export async function findAnimeByTitle(query) {
    const result = await pool.query("SELECT * FROM anime WHERE title ILIKE $1",
        [`%${query}%`]
    );

    return result.rows;
}

export async function paginations(limit, offset) {
    const result = await pool.query("SELECT * FROM anime LIMIT $1 OFFSET $2",
        [limit, offset]
    );

    const total = await pool.query("SELECT COUNT(*) FROM anime");

    return{
        anime: result.rows,
        total: Number(total.rows[0].count)
    };
};

export async function LatestAiring() {
    const result = await pool.query("SELECT * FROM anime ORDER BY aired_from DESC");

    return result.rows;
}

export async function getAllAnime() {
    const result = await pool.query('SELECT id, external_id, title FROM anime');

    return result.rows;
}

export async function findCharacterById(animeId) {
    const result = await pool.query(`
        SELECT *
         FROM characters
         WHERE anime_id = $1
         ORDER BY
            CASE
                WHEN role = 'Main' THEN 0
                ELSE 1
            END,
            name`,
        [animeId]
        );
        return result.rows;
}