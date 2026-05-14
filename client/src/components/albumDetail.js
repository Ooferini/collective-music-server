import SongListItem from './songListItem';

export default function AlbumDetail(album) {
  return (
    <div className='h-dvh w-3/4 overflow-y-scroll p-10 flex flex-col'>
      <div className='text-3xl'>{album.album.title}</div>
      <div className='text-2xl'>{album.album.artist}</div>
      <div className='text-2xl pb-4'>uploaded by {album.album.uploader}</div>
      <ul className='pb-4'>
        {album?.album?.tracks?.map((e, eIndex) => {
          return (
            <SongListItem album={album} index={eIndex} song={e}></SongListItem>
          );
        })}
      </ul>
      comments:
      <ul className='p-4 flex flex-row'>
        {album.album.comments?.map((e) => {
          return (
            <li className='flex flex-row px-4'>
              <p className='pr-2'>{e.author}:</p>
              <p>{e.body}</p>
            </li>
          );
        })}
      </ul>
      <div>
        <form className='flex flex-col'>
          <label for='comment'>new comment:</label>
          <input
            type='text'
            id='comment'
            name='comment'
            className='mt-2 w-1/4 border border-black resize'
          />
        </form>
      </div>
    </div>
  );
}
