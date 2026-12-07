export const ProductsLoader = async () => {
  // const res = await fetch('https://node-app-mu-taupe.vercel.app/movies');
  const res = await fetch('https://node-app-mu-taupe.vercel.app/movies');
  return res.json();
}