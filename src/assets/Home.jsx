import React, { useState, useRef } from 'react';
import Nabar from '../Com/Nabar';
import Select from 'react-select';
import Editor from '@monaco-editor/react';
import { FiCode } from 'react-icons/fi';
import { IoCloseSharp, IoCopy } from 'react-icons/io5';
import { PiExportBold } from 'react-icons/pi';

import { GoogleGenAI } from "@google/genai";

import { ClipLoader } from 'react-spinners';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function Home() {
  const options = [
    { value: 'html-css', label: 'html + css' },
    { value: 'html- tailwind', label: 'html+tailwind css' },
    { value: 'react', label: 'react + tailwind css' },
    { value: 'next', label: 'next + tailwind css' },
    { value: 'node', label: 'node + tailwind css' },

  ]
  const [outputScreen, setOutputScreen] = useState(false);
  const [tab, setTab] = useState(1);
  const [prompt, setPrompt] = useState("");
  const [frameWork, setFrameWork] = useState(options[0]);
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const iframeRef = useRef(null);
  const ai = new GoogleGenAI({
    apiKey: "AIzaSyCttYER3w0wcSn4DbDtOo5IEoR2v47gxVU",
  });
 async function main() {
  setLoading(true);
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: `
     You are an experienced programmer with expertise in web development and UI/UX design. You create modern, animated, and fully responsive UI components. You are highly skilled in HTML, CSS, Tailwind CSS, Bootstrap, JavaScript, React, Next.js, Vue.js, Angular, and more.

Now, generate a UI component for: ${prompt}  
Framework to use: ${frameWork.value}  
setoutputScreen(true);

Requirements:  
- The code must be clean, well-structured, and easy to understand.  
- Optimize for SEO where applicable.  
- Focus on creating a modern, animated, and responsive UI design.  
- Include high-quality hover effects, shadows, animations, colors, and typography.  
- Return ONLY the code, formatted properly in **Markdown fenced code blocks**.  
- Do NOT include explanations, text, comments, or anything else besides the code.  
- And give the whole code in a single HTML file.
      `,
  })
  console.log(response.text);
  setCode(response.text);
  setLoading(false);
  setOutputScreen(true);

}

const copyCode = async () => {
    if (!code.trim()) return toast.error("No code to copy");
    try {
      await navigator.clipboard.writeText(code);
      toast.success("Code copied to clipboard");
    } catch (err) {
      console.error('Failed to copy: ', err);
      toast.error("Failed to copy");
    }
  };


   const downnloadFile = () => {
    if (!code.trim()) return toast.error("No code to download");

    const fileName = "GenUI-Code.html"
    const blob = new Blob([code], { type: 'text/plain' });
    let url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    link.click();
    URL.revokeObjectURL(url);
    toast.success("File downloaded");
  };
  return (
    <>
      <Nabar />
      <ToastContainer position="top-right" autoClose={2000} hideProgressBar={false} newestOnTop={false} closeOnClick rtl={false} pauseOnFocusLoss draggable pauseOnHover theme="dark" />
      <div className='grid grid-cols-1 md:grid-cols-2 gap-6 px-6 md:px-12 py-8 h-[calc(100vh-100px)]'>
        <div className='w-full h-full bg-[#0f0f14] rounded-xl border border-zinc-800'>
          <h1 className='gradient-text text-2xl py-5 px-6 md:px-8 font-bold'>AI Chat Box</h1>
          <p className='text-gray-400 px-6 md:px-8 text-base md:text-lg mb-6'>Describe your component. AI will generate production-ready code.</p>
          <h3 className='text-gray-300 px-6 md:px-8 mb-2 text-sm md:text-base'>Choose your framework</h3>
          <Select className='px-6 md:px-8'
            options={options}
            theme={(theme) => ({
              ...theme,
              colors: {
                ...theme.colors,
                primary25: '#333333',   // hover background
                primary: '#6b21a8',     // selected border/purple
                neutral0: '#1f1f1f',    // dropdown background
                neutral80: '#f5f5f5',   // text color
              },
            })}
            styles={{
              control: (base) => ({
                ...base,
                backgroundColor: '#1f1f1f',
                color: '#f5f5f5',
                borderColor: '#6b21a8',
              }),
              menu: (base) => ({
                ...base,
                backgroundColor: '#1f1f1f',
              }),
              option: (base, state) => ({
                ...base,
                backgroundColor: state.isFocused ? '#333333' : '#1f1f1f',
                color: '#f5f5f5',
              }),
            }}
            onChange={(opt) => setFrameWork(opt)}
            
            
          />

          <textarea onChange={(e) => setPrompt(e.target.value)} value={prompt} className='p-4 mx-6 md:mx-8 mt-6 min-h-[220px] w-[calc(100%-3rem)] md:w-[calc(100%-4rem)] rounded-lg bg-[#111014] border border-zinc-800 text-gray-200 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-600/40 focus:border-purple-600/60' placeholder='Describe your component. Include layout, interactions, and styling preferences.'></textarea>
          <button onClick={() => main()} disabled={loading} className={`mt-6 flex items-center gap-2 mx-6 md:mx-8 px-4 py-2 rounded-lg border border-zinc-700 font-semibold ${loading ? 'opacity-70 cursor-not-allowed bg-zinc-800 text-gray-300' : 'bg-purple-600 text-white hover:bg-purple-500'}`}>
          {
            loading === true ? <ClipLoader color="#6b21a8" size={20} loading={loading} /> : "Generate"
          }
          </button>
        </div>

        {/* right panel */}
        <div className=' right w-full h-full bg-[#0f0f14] rounded-xl border border-zinc-800'>
          <div className="relative mt-2 w-full h-[80vh] bg-[#141319] rounded-xl overflow-hidden">
            {
              outputScreen === false ?
                <>
              
              
                  <div className="w-full h-full flex items-center flex-col justify-center">
                    <div className="p-5 w-[70px] flex items-center justify-center text-[30px] h-[70px] rounded-full bg-gradient-to-r from-purple-400 to-purple-600">
                      <FiCode />
                    </div>
                    <p className='text-[16px] text-gray-400 mt-3'>your component & code will appear here.</p>
                  </div>
                </> :
                <>
                  <div className='top w-full h-[60px] flex items-center justify-between gap-5 bg-[#111014] border-b border-zinc-800 px-6 md:px-8'>
                    <button
                      onClick={() => setTab(1)}
                      className={`w-1/2 py-2 rounded-lg transition-all ${tab === 1 ? "bg-purple-600 text-white" : "bg-zinc-800/60 text-gray-300 hover:bg-zinc-700/60"}`} >
                      Code
                    </button>
                    <button
                      onClick={() => setTab(2)}
                      className={`w-1/2 py-2 rounded-lg transition-all ${tab === 2 ? "bg-purple-600 text-white" : "bg-zinc-800/60 text-gray-300 hover:bg-zinc-700/60"}`}
                    >
                      Preview
                    </button>
                  </div>


                  <div className="bg-[#17171C] w-full h-[50px] flex items-center justify-between px-4 border-b border-zinc-800">
                    <p className='font-bold text-gray-200'>Code Editor</p>

                    <div className="flex items-center gap-2">
                      {
                        tab === 1 ?
                          <>
                            <button onClick={copyCode} className="w-10 h-10 rounded-xl border border-zinc-800 flex items-center justify-center hover:bg-[#333]"><IoCopy /></button>
                            <button onClick={downnloadFile} className="w-10 h-10 rounded-xl border border-zinc-800 flex items-center justify-center hover:bg-[#333]"><PiExportBold /></button>
                          </>
                          :
                          <>
                            <button onClick={() => setOutputScreen(false)} className="w-10 h-10 rounded-xl border border-zinc-800 flex items-center justify-center hover:bg-[#333]"><IoCloseSharp /></button>
                            <button onClick={copyCode} className="w-10 h-10 rounded-xl border border-zinc-800 flex items-center justify-center hover:bg-[#333]"><IoCopy /></button>
                          </>
                      }


                    </div>
                  </div>


                  <div className='editor h-full'>
                    {
                      tab === 1 ?
                        <>
                          <Editor onChange={(value) => setCode(value ?? "") } height="100%" theme="vs-dark" language="html" value={code} />
                        </> :
                        <>
                          <iframe ref={iframeRef} srcDoc={code} className="preview w-full h-full flex bg-white rounded-b-xl text-black items-center justify-center ring-1 ring-zinc-200"></iframe>
                        </>
                    }
                  </div>
                </>
            }
          </div>
        </div>


        {/* {this is last div} */}   
      </div>
    </>
    // from this part ui design is done
  )
}
// AIzaSyCttYER3w0wcSn4DbDtOo5IEoR2v47gxVU

export default Home