// import css from './Loader.module.css';
// import { useState } from 'react';
// import { fetchMovies } from '../../services/movieService';

// export default function Loader() {
//   const [isLoading, setIsLoading] = useState(false);
//   const handleSearch = async (query: string) => {
//     try {
//       setIsLoading(true);
//     } catch {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <>
//       {isLoading && (
//         <p className={css.text}>Loading movies, please wait...</p>
//       )}
//     </>
//   );
// }

import css from './Loader.module.css';

export default function Loader() {
  return <p className={css.text}>Loading movies, please wait...</p>;
}
