import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import HeaderTxt from "./HeaderTxt"
import {person} from './data.js'
import buttonAdd from './buttonAdd'

function App() {
  type Member = { 
    nameTH: string;    // ชื่อภาษาไทย 
    nameEN: string;    // ชื่อภาษาอังกฤษ 
    heightCm: number;  // ส่วนสูง (เซนติเมตร) 
    age: number;       // อายุ (ปี) 
    imageUrl: string;  // ลิงก์รูป
  }; 

  const BUS_MEMBERS: Member[] = [ 
    { nameTH: "อลัน พศวีร์ ศรีอรุโณทัย", nameEN: "Alan", heightCm: 185, age: 23,
      imageUrl : "https://thebeus.com/_next/image/?url=https%3A%2F%2Fi0.wp.com%2Fbk.thebeus.com%2Fwp-content%2Fuploads%2F2024%2F03%2FGBd-7d-bQAAdLA5.jpg%3Ffit%3D800%252C1200%26ssl%3D1&w=3840&q=75"
    }, 
    // ... ที่เหลือ
  ]; 

  const SAJA_MEMBERS: Member[] = [
    {nameEN : "Mystery", nameTH : "มิสเตอร์รี่", heightCm : 180, age : 22,
      imageUrl : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRU3lplEEyMpnwJqlhQUSvgkjTCRxBGMn0TSw&s"
    },
    // ... ที่เหลือ
  ]; 

  // state
  const [title, setTitle] = useState("CSMJU");
  const [message, setMessage] = useState("สอบเสร็จแล้ว สบายใจจัง");
  const [status, setStatus] = useState(false);
  const [fontSize, setFontSize] = useState(20);

  return (
    <>
      <div>
        <h1
          style={{ fontSize: `${fontSize}px` }}
          className={status ? "green-txt" : "red-txt"}
        >
          {title}
        </h1>
      </div>

      <h2>{message}</h2>

      <div>
        <HeaderTxt title = "Computer Science" txtsize = "100" status = {false}/>
        <HeaderTxt title = "Meajo University" txtsize = "50" status = {true}/>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>

      <div className="card">
        {/* toggle status */}
        <button onClick={() => setStatus(!status)}>
          {status ? <span className='green-txt'>true</span> : <span className='red-txt'>false</span>}
        </button>

        {/* font size control */}
        <button onClick={() => setFontSize(fontSize + 2)}>เพิ่มขนาด</button>
        <button onClick={() => setFontSize(fontSize - 2)}>ลดขนาด</button>

        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>

      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
