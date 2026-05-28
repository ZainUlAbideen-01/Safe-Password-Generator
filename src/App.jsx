import { useCallback, useEffect, useRef, useState } from 'react'

function App() {

  const [length, setlength] = useState(8)
  const [charallowed, setchar] = useState(false);
  const [numallowed, setnum] = useState(false);
  const [password, setpass] = useState('');
  const passRef = useRef(null);

  const copy = useCallback(() => {
    window.navigator.clipboard.writeText(password);
    passRef.current?.select();
  }, [password])

  const generatepassword = useCallback(() => {

    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    let char;
    let pass = '';

    if (numallowed) {
      str += "1234567890";
    }
    if (charallowed) {
      str += "!@#$%^&*()_+";
    }
    for (let i = 1; i <= length; i++) {
      char = Math.floor((Math.random() * str.length));
      pass += str[char];
    }

    setpass(pass);

  }, [length, numallowed, charallowed])

  useEffect(() => {
    generatepassword()
  }, [length, numallowed, charallowed])

  return (
    <>
      <div className='w-screen h-full flex justify-center'>

        <div className='bg-gray-700 mt-25 rounded-2xl py-5 px-8 flex flex-col gap-5'>

          <div className='rounded-2xl'>
            <input type="text" className='outline-0 bg-white p-2 rounded-s-xl w-110 text-xl text-orange-500' value={password} readOnly ref={passRef} />
            <button className='bg-blue-800 text-white font-semibold p-2 rounded-e-xl text-xl cursor-pointer' onClick={copy}>copy</button>
          </div>

          <div className='text-orange-500 flex items-center gap-7'>
            <div className='flex items-center gap-3'>
              <input type="range" defaultValue={8} min={8} max={100} onChange={(e) => { setlength(e.target.value) }} /> Length : ({length})
            </div>
            <div className='flex items-center gap-3'>
              <input type="checkbox" onChange={() => { setnum(prev => !prev) }} /> Numbers
            </div>
            <div className='flex items-center gap-3'>
              <input type="checkbox" onChange={() => { setchar(prev => !prev) }} /> Characters
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
