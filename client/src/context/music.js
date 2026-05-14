import { createContext, useEffect, useState } from 'react';
import axios from 'axios';

const api = 'http://localhost:9000';

const AlbumsContext = createContext();

const Provider = ({ children }) => {
  const [currentSong, setCurrentSong] = useState({});
  const [currentSongUrl, setCurrentSongUrl] = useState(
    'http://localhost:9000/music/josef/',
  );
  const [catalog, setCatalog] = useState({});
  const [currentAlbum, setCurrentAlbum] = useState({});

  const fetchCatalog = async () => {
    const response = await axios.get(`${api}/catalog`);
    setCatalog(response.data);
    console.log('fetching catalog');
  };

  const createAlbum = async (album) => {
    // create formData object
    const formData = new FormData();
    album.forEach((file) => {
      formData.append('songs', file);
    });

    const response = await axios.post(`${api}/upload`, { formData });

    // const updatedAlbums = [...albums, response.data];
    // setAlbums(updatedAlbums);
  };

  const testChange = async (foo) => {
    const response = await axios.post(`${api}/upload`, { foo });
    console.log(response);
    fetchCatalog();
  };

  const updateCurrentAlbum = (album) => {
    setCurrentAlbum(album);
  };

  const updateCurrentSong = (song, slug) => {
    setCurrentSong(song);
    setCurrentSongUrl(`http://localhost:9000/music/josef/${slug}`);
  };

  const getSongFile = (slug, track) => {};

  // all this below is sample
  // const deleteTodoById = async (id) => {
  //   await axios.delete(`http://localhost:3001/todos/${id}`);

  //   const updatedTodos = todos.filter((todo) => {
  //     return todo.id !== id;
  //   });
  //   setTodos(updatedTodos);
  // };

  // const editTodoById = async (id, newTitle) => {
  //   const response = await axios.put(`http://localhost:3001/todos/${id}`, {
  //     title: newTitle,
  //   });

  //   const updatedTodos = todos.map((todo) => {
  //     if (todo.id === id) {
  //       return { ...todo, ...response.data };
  //     }
  //   });
  //   setTodos(updatedTodos);
  // };

  // change these
  const valuesToShare = {
    catalog,
    createAlbum,
    fetchCatalog,
    testChange,
    updateCurrentAlbum,
    currentAlbum,
    updateCurrentSong,
  };

  return (
    <AlbumsContext.Provider value={valuesToShare}>
      {children}
    </AlbumsContext.Provider>
  );
};

export { Provider };
export default AlbumsContext;
