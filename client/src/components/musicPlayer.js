import { useState } from 'react';
import useMusicContext from '../hooks/use-music-context';

export default function MusicPlayer() {
  const { currentSong, currentSongUrl } = useMusicContext();

  return (
    <div className='h-[30%] bg-blue-300'>
      <p className='mx-auto text-xl'>{currentSong}</p>
      <audio controls src={currentSongUrl} />
      <p
        onClick={() => {
          console.log(currentSong);
          console.log(currentSongUrl);
        }}
      >
        play
      </p>
    </div>
  );
}
