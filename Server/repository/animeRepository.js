import pool from "../db/animedb.js"

export default async function insertAnime(anime){
    const query= `
    INSERT INTO anime (external_id, title, description, episodes, status, aired_from, aired_to, image_url, score, rating)
    VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
    ON CONFLICT (external_id)
    DO UPDATE SET
        title = EXCLUDED.title,
        description = EXCLUDED.description,
        episodes = EXCLUDED.episodes,
        status = EXCLUDED.status,
        aired_from = EXCLUDED.aired_from,
        aired_to = EXCLUDED.aired_to,
        image_url = EXCLUDED.image_url,
        score = EXCLUDED.score,
        rating = EXCLUDED.rating,
        updated_at = NOW()
    RETURNING *;
    `;
    
    const values = [
        anime.external_id,
        anime.title,
        anime.description,
        anime.episodes,
        anime.status,
        anime.aired_from,
        anime.aired_to,
        anime.image_url,
        anime.score,
        anime.rating
    ];

   const result =  await pool.query(query, values);

    return result.rows[0]
}

export async function insertGenre(genre){
    const query = `
        INSERT INTO genres (external_id, name)
        VALUES ($1, $2)
        ON CONFLICT (external_id)
        DO UPDATE SET name = EXCLUDED.name

        RETURNING *;
        `;
        const result = await pool.query(query, [
        genre.external_id,
        genre.name
        ]);

        return result.rows[0];

}

export async function insertAnimeGenre(animeId, genreId) {
    const query = `
        INSERT INTO anime_genres (anime_id, genre_id)
        VALUES ($1, $2)
        ON CONFLICT DO NOTHING;
    `;

    await pool.query(query, [animeId, genreId]);
}




export async function insertStudio(studio) {
    const query = `
        INSERT INTO studios (external_id, name)
        VALUES ($1, $2)

        ON CONFLICT (external_id)
        DO UPDATE SET name = EXCLUDED.name

        RETURNING *;
    `;

    const result = await pool.query(query, [
        studio.external_id,
        studio.name
    ]);

    return result.rows[0];
}


export async function insertAnimeStudio(animeId, studioId) {
    const query = `
        INSERT INTO anime_studios (anime_id, studio_id)
        VALUES ($1, $2)
        ON CONFLICT DO NOTHING;
    `;

    await pool.query(query, [animeId, studioId]);
}