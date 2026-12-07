"use client";
import {useEffect,useRef,useState} from "react";

const key="ftcilliant.sound";

export function usePollenSound(){
  const [enabled,setEnabled]=useState(true);
  const context=useRef<AudioContext|null>(null);
  const clip=useRef<Promise<AudioBuffer>|null>(null);
  useEffect(()=>{
    try{setEnabled(localStorage.getItem(key)!=="off");}catch{}
    return ()=>{void context.current?.close();};
  },[]);

  function prepare(){
    if(!enabled||!window.AudioContext)return;
    try {
      const audio=context.current??(context.current=new AudioContext());
      void audio.resume().catch(()=>{});
      clip.current??=fetch("/audio/pollen.ogg")
        .then(response=>{
          if(!response.ok)throw Error("Sound unavailable");
          return response.arrayBuffer();
        })
        .then(bytes=>audio.decodeAudioData(bytes));
      void clip.current.catch(()=>{clip.current=null;});
    }catch{}
  }

  function play(){
    const audio=context.current;
    if(!enabled||!audio||!clip.current)return;
    void clip.current.then(buffer=>{
      if(audio.state!=="running")return;
      const source=audio.createBufferSource();
      const volume=audio.createGain();
      source.buffer=buffer;
      volume.gain.value=.16;
      source.connect(volume).connect(audio.destination);
      source.start();
    }).catch(()=>{});
  }

  function toggle(){
    const next=!enabled;
    setEnabled(next);
    try{localStorage.setItem(key,next?"on":"off");}catch{}
  }

  return {enabled,prepare,play,toggle};
}
