import React, { useContext } from 'react'
import assets from '../assets/assets';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/authContextStore';


const Profile = ({ theme, onThemeChange }) => {

  const {authUser, updateProfile} = useContext(AuthContext);

  const [selectedImg, setSelectedImg] = useState(null)
  const navigate = useNavigate();
  const [name, setName] = useState(authUser?.fullName || "");

const handleSubmit = async (e) => {
  e.preventDefault();
  if(!selectedImg){
    await updateProfile({fullName: name});
    navigate('/');
    return;
  }

  const reader = new FileReader();
  reader.readAsDataURL(selectedImg);
  reader.onload = async () => {
    const base64Img = reader.result;
    await updateProfile({profilePic: base64Img, fullName: name});
    navigate('/');
  };
  // Handle form submission logic here
}

  return (
    <div className='min-h-screen flex items-center justify-center bg-[var(--app-background)] p-4'>
      <div className='w-5/6 max-w-2xl bg-[var(--surface)] text-[var(--text-color)] border border-[var(--border-color)] shadow-lg flex items-center justify-between max-sm:flex-col-reverse rounded-2xl'>
        <form onSubmit={handleSubmit} className="flex flex-col gap-5 p-10 flex-1">
          <h2 className='text-xl font-semibold'>Settings</h2>
          <label htmlFor='theme' className='flex flex-col gap-2 text-sm text-[var(--text-muted)]'>
            Theme
            <select
              id='theme'
              value={theme}
              onChange={(event) => onThemeChange(event.target.value)}
              className='p-2 border border-[var(--input-border)] bg-[var(--surface)] text-[var(--text-color)] rounded-md focus:outline-none focus:ring-2 focus:ring-[var(--accent-color)]'
            >
              <option value='white'>White</option>
              <option value='cream'>Cream</option>
              <option value='ash'>Ash</option>
            </select>
          </label>
          <h3 className='text-lg'>Profile details</h3>
          <label htmlFor="avatar" className='flex items-center gap-3 cursor-pointer'>
            <input onChange={(e)=>setSelectedImg(e.target.files[0])} type="file" id='avatar' accept='.png, .jpg, .jpeg' hidden/>
            <img src={selectedImg ? URL.createObjectURL(selectedImg) : assets.avatar_icon} alt="" className={`w-12 h-12 ${selectedImg && 'rounded-full'}`}/>
            upload profile image
          </label>
          <input onChange={(e)=> setName(e.target.value)} value={name} type="text" required placeholder='Your name' className='p-2 border border-[var(--input-border)] bg-[var(--surface)] rounded-md focus:outline-none focus:ring-2 focus:ring-[var(--accent-color)]'/>
          <button type="submit" className='bg-[var(--accent-color)] hover:bg-[var(--accent-hover)] text-[var(--accent-foreground)] p-2 rounded-full text-lg cursor-pointer'>Save</button>
        </form>
        <img className='max-w-44 aspect-square rounded-full mx-10 max-sm:mt-10' src={authUser?.profilePic || assets.avatar_icon} alt='' />
      </div>

    </div>
  )
}

export default Profile