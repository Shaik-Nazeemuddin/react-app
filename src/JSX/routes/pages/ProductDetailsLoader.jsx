
export const ProductDetailsLoader = async ({ params }) => {
  const { id } = params;
  // const res = await fetch('https://node-app-mu-taupe.vercel.app/movies/' + id);
  const res = await fetch('https://node-app-mu-taupe.vercel.app/movies/' + id);
  return await res.json();
}