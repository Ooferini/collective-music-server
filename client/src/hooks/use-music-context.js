import { useContext } from 'react';
import MusicContext from '../context/music';

const useMusicContext = () => {
  return useContext(MusicContext);
};

export default useMusicContext;
