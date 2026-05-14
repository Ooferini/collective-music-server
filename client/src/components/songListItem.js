import useMusicContext from '../hooks/use-music-context';

export default function SongListItem(props) {
  const { currentAlbum } = useMusicContext();
  const { index, song } = props;
  let url = `http://localhost:9000/music/josef/${currentAlbum.path}/${index + 1}.mp3`;

  return (
    <li
      className='list-decimal list-inside even:bg-slate-300 hover:bg-blue-200 underline cursor-alias'
      onClick={() => {
        window.open(url, '_blank').focus();
      }}
    >
      {song}
    </li>
  );
}
