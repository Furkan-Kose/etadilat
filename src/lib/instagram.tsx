
// const getInstagramPosts = async () => {
//     const url = `https://graph.instagram.com/me/media?fields=id,caption,thumbnail_url,media_url,timestamp,media_type,permalink,children{media_url,media_type}&access_token=${process.env.INSTAGRAM_KEY}`;
//     const res = await fetch(url, { next: { revalidate: 3600 } });
  
//     if (!res.ok) {
//         throw new Error("Failed");
//     }
  
//     const data = await res.json();
//     return data.data
//   }
  
//   export default getInstagramPosts;