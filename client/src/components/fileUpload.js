import { useState, useRef } from 'react';
import axios from 'axios';
import useMusicContext from '../hooks/use-music-context';

const FileUpload = () => {
  const [files, setFiles] = useState([]); // storing the uploaded file
  const { fetchCatalog } = useMusicContext();

  const form = useRef(); // accesing input element

  const handleChange = (e) => {
    const formFiles = e.target.files; // accessing file
    setFiles(formFiles); // storing file
  };

  const uploadFile = async () => {
    // create formData object
    const formData = new FormData();
    Array.from(files).forEach((file) => {
      formData.append('songs', file);
    });

    console.log(formData);
    const response = await axios
      .post(`http://localhost:9000/upload`, formData)
      .then(() => {
        console.log('fetching again');
        fetchCatalog();
      });
    console.log(response);
  };

  return (
    <div className='flex flex-col justify-around h-[30%] bg-blue-300'>
      <p className='text-xl mx-auto'>Upload</p>
      <label for='file-upload' className='cursor-pointer mx-auto underline'>
        Choose Files
      </label>
      <input
        id='file-upload'
        type='file'
        ref={form}
        onChange={handleChange}
        accept='.mp3'
        multiple
        className='hidden'
      />
      <button onClick={uploadFile} className='underline'>
        Upload
      </button>
    </div>
  );
};

export default FileUpload;
