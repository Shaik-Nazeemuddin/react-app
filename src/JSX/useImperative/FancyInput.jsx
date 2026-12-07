import React,{ useState,useRef,useImperativeHandle } from 'react';

const FancyInput = ({ref}) => {
    const[input,setInput] = useState('');
    const inputRef = useRef(null);

    useImperativeHandle(ref,() => ({
            focus: () => {
                inputRef.current.focus();
            },
            clear : () => {
                inputRef.current.value = "";
            }
    }));
    
    return(
        <input 
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        ref={inputRef} 
    />
  )
}

export default FancyInput;