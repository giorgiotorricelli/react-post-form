import { useState } from 'react'

const initialValues = {
    autore : '',
    titolo : '',
    descrizione : '',
    privacy : 'private'
};

function App() {

  const [targetedValue, setTargetedValue] = useState(initialValues);
  const [formData, setFormData] = useState({});

  function handleChange(event){
    const target = event.target;
    const value = target.value;
    const targetName = target.name;

    const newTargetedValue = {
      ...targetedValue,
      [targetName] : value
    };

    setTargetedValue(newTargetedValue);
  }

  function submitHandler(event){
    event.preventDefault();
    const target = event.target;
    const value = target.value;
    setFormData(targetedValue);
    setTargetedValue(initialValues);
    
  }

  return <>
    <form onSubmit={submitHandler} value={formData}>
      <label htmlFor="author">Author</label>
      <input type="text" name='autore' id='author' value={targetedValue.autore} onChange={handleChange}/>
      <label htmlFor="title">Title</label>
      <input type="text" name='titolo' id='title' value={targetedValue.titolo} onChange={handleChange}/>
      <label htmlFor="articleBody">Description</label>
      <textarea type="text" name='descrizione' id='articleBody' value={targetedValue.descrizione} onChange={handleChange}/>
      <label htmlFor="public">Public</label>
      <input type="radio" name="privacy" id="public" value='public' checked={targetedValue.privacy === 'public'} onChange={handleChange}/>
      <label htmlFor="private">Private</label>
      <input type="radio" name="privacy" id="private" value='private' checked={targetedValue.privacy === 'private'} onChange={handleChange}/>
      <button className='btn btn-primary' type='submit'>Post</button>
      <p>{JSON.stringify(formData)}</p>
    </form>
  </>
}

export default App
