import useMusicContext from '../hooks/use-music-context';

export default function AlbumListItem(album) {
  const { updateCurrentAlbum, currentAlbum } = useMusicContext();

  return (
    <li
      className='mx-auto w-full px-2 py-1 cursor-pointer list-none bg-white even:bg-slate-300 hover:bg-blue-300 text-blue-500 underline'
      onClick={() => {
        updateCurrentAlbum(album.album);
      }}
    >
      {`${album.album.artist} - ${album.album.title}`}
    </li>
  );
}
