import { useEffect } from 'react';
import useMusicContext from './hooks/use-music-context';
import SidePanel from './components/sidePanel';
import AlbumDetail from './components/albumDetail';
import FileUpload from './components/fileUpload';

export default function App() {
  const { fetchCatalog, currentAlbum } = useMusicContext();

  useEffect(() => {
    fetchCatalog();
  }, []);

  return (
    <div className='h-dvh w-full flex flex-row overflow-scroll font-mono'>
      <SidePanel />
      <AlbumDetail album={currentAlbum} />
    </div>
  );
}
