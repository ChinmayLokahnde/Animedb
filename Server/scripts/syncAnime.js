import {validateData, validateGenre, validateStudio} from "../validator/validateData.js";
import transformData from "../transformations/dataTransformator.js";

import insertAnime, {
    insertAnimeGenre,
    insertStudio,
    insertAnimeStudio,
    insertGenre
} from "../repository/animeRepository.js";


async function syncAnime() {
    for (let page = 1; page <= 2; page++) {
        console.log(`Fetching page: ${page}`);

        const response = await fetch(
            `https://api.jikan.moe/v4/top/anime?page=${page}`
        );

        if (!response.ok) {
            console.log(`Request failed: ${response.status}`);
            continue;
        }

        const result = await response.json();

        for (const rawData of result.data) {

            const validationResult = validateData(rawData);

            if (!validationResult.isValid) {
                console.log(validationResult.errors);
                continue;
            }

            const transformedAnime = transformData(validationResult.data);

            const insertedAnime = await insertAnime(transformedAnime);

            console.log(`Inserted: ${transformedAnime.title}`);


            for (const rawGenre of rawData.genres) {

                const validation = validateGenre(rawGenre);

                if (!validation.isValid) {
                    console.log(validation.errors);
                    continue;
                }

                const genre = {
                    external_id: validation.data.mal_id,
                    name: validation.data.name
                };

                const insertedGenre = await insertGenre(genre);

                await insertAnimeGenre(
                    insertedAnime.id,
                    insertedGenre.id
                );
            }


            for (const rawStudio of rawData.studios) {

                const validation = validateStudio(rawStudio);

                if (!validation.isValid) {
                    console.log(validation.errors);
                    continue;
                }

                const studio = {
                    external_id: validation.data.mal_id,
                    name: validation.data.name
                };

                const insertedStudio = await insertStudio(studio);

                await insertAnimeStudio(
                    insertedAnime.id,
                    insertedStudio.id
                );
            }
        }
    }

    console.log("Sync completed, data is transformed");
}

syncAnime();