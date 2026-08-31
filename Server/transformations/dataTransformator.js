export default function transformData(data){
   const {
    mal_id: external_id,
    title: title,
    title_english,
    titles,
    synopsis: description,
    episodes: episodes,
    status: status,
    aired:{
        from: aired_from,
        to: aired_to
    },
    images:{
        jpg:{
            large_image_url: image_url
        }
    }
   } = data

   const englishTitle = titles?.find(
    (item) => item.type === "English"
    )?.title;

   const transform ={
    external_id,
    title: englishTitle || title_english || title,
    description,
    episodes,
    status,
    aired_from,
    aired_to,
    image_url
   }

   return transform;
}