import useMusicContext from '../hooks/use-music-context';
import AlbumListItem from './albumListItem';
import MusicPlayer from './musicPlayer';
import FileUpload from './fileUpload';

export default function SidePanel() {
  const { catalog, currentAlbum, fetchCatalog } = useMusicContext();

  return (
    <div className='h-dvh w-1/4 flex flex-col bg-gray-400 border-r-2'>
      <div
        className='flex flex-col mx-auto justify-around text-2xl  p-4 h-[10%]'
        onClick={fetchCatalog}
      >
        {catalog.name}
      </div>
      <div className=' flex flex-col overflow-y-scroll'>
        {catalog.albums?.map((e) => {
          return <AlbumListItem album={e} />;
        })}
      </div>
      <FileUpload />
    </div>
  );
}
