import {useState} from "react";
import axios from 'axios';
import { useEffect } from "react";
import SpeechRecognition, {useSpeechRecognition} from 'react-speech-recognition';

function App(){

  let [value, setValue] = useState('');
  let [symbol, setSymbol] = useState('');
  let [val, setVal] = useState('');
  let [sym, setSym] = useState('');
  //const startListening = () => Speec


  
  const commands = [
    {
      command: /[\d]/, // Matches "hello" followed by any text
      callback: () => {
        value = value + val;
        setValue(value);
        resetTranscript();
      }
    },
    {
      command: /[\+\-\*\/]/, // Matches "set color to" followed by red, blue, or green
      callback: (command) => {
        value = value + symbol;
        setValue(value);
        resetTranscript();
        console.log(command);
      }
    },
    {
      command: /(plus|minus|into|divide)/gi,
      callback : () => {
          if(sym == "Plus"){
            value = value + "+";
          }
          else if(sym == "minus"){
            value = value + "-";
          }
          else if(sym == 'into'){
            value = value + "*";
          }
          else if(sym == 'divide'){
            value = value + "/";
          }
          setValue(value);
          resetTranscript();
      }
    }
    
  ];

  const {transcript, listening,resetTranscript,browserSupportsSpeechRecognition,isMicrophoneAvailable} = useSpeechRecognition({commands});

  if(!browserSupportsSpeechRecognition){
    return <span>Browser does not support speech recognition</span>
  }

  

  
  //  let [data, setData] = useState([]);
   
  // let [firstNumber, setFirstNumber] = useState('');
  let [isOperator, setIsOperator] = useState(false);
  // let [secondNumber, setSecondNumber] = useState('');
  // let [stack, setStack] = useState([]);
  // let [result, setResult] = useState(0);

  // function handleClick(number){

  //   console.log("firstNumber : "+ firstNumber);
  

  //   if(stack[0] == "+"){

  //     secondNumber = secondNumber + number;
      
      
  //     setValue(value + number);
  //     setSecondNumber(secondNumber);

  //     setIsOperator(false);
    

  //   }
  //   else{

  //     firstNumber = firstNumber + number;
      
  //     setValue(value + number);
  //     setFirstNumber(firstNumber);
  //   }
  // }
  // console.log(firstNumber);

  // function handleOperator(symbol){

  //   if(isOperator){
  //     setValue(value);
  //   }
  //   else if(secondNumber != ''){
      
  //       let resultarr = [Number(firstNumber),+stack[0],Number(secondNumber)];

  //       result = resultarr.join(',');
  //       setResult(result);
  //       console.log(result);
  //   }
  //   else
  //   {
  //     setIsOperator(true);
  //     stack.push(symbol);
      
  //     setValue(value + symbol);
  //   }

  // }
  
  // function handleChange(e){
  //   setValue(e.target.value);
  // }

  
  // async function handleClick(){
  //     const res = await axios.post("http://localhost/test/test.php", {name : value});
  //     console.log(res.data.success);

    

      
  // }
 
  // useEffect(() => {
  //   getData();
  // },[]) 




    // let i = 0;
// useEffect(() => {       
//     if(transcript.length > 0){

//       let i = 0;

//       const regex = /\d/;
//       const oper = /[\+\-\*\/]/;

//         while(i < transcript.length){
//           if(regex.test(transcript[i])){
//             value = value + transcript[i];
//             i++;
//           }
//           else if(oper.test(transcript[i])){
//               value = value + transcript[i];
//               resetTranscript();
//               break;

//           }
//         }

//     }
// })
    


    


    // useEffect(() => {

       
    val = transcript.replace(/\D/g, '');
    symbol = transcript.replace(/[^\+\-\*\/]/g,'');
;
      
    //let str = "hello world this is World js";
    sym = transcript.replace(/\b((?!plus|minus|into|divide)\w+)\b/gi, (match) => ' '.repeat(match.length));

    console.log(sym.trim());
    //   let sym = transcript.replace();

    //   setVal(val);
    
    //   if(sym){
    //     setSym(sym);
    //     setIsOperator(true);
    //   }  
     

    // }, [transcript])
    
    // console.log(transcript.length);

    // useEffect(()=>{

    //     value = value + val + sym;
    //     setValue(value);


    //     //setIsOperator(false);
    //     resetTranscript();


    // },[isOperator])


    console.log("The value is : "+ value);
    
    console.log("The transcript is : "+ transcript);
      // console.log("THE LENGTH OF SYMBOL :" + symbol.length);


      // if(symbol == "+"){
      //   value = value+symbol;
      //   symbol = '';
      //   setSymbol(symbol);
      // }
    // let input = document.querySelector('#calc');
    // input.value = input.value + value;

    // if(symbol){
    //   input.value = input.value + symbol;
    // }

  
      //console.log("the value : "+ value);

  // let getData = async() => {

  //       let data = await axios.get("http://localhost/test/test.php");
  //       setData(data.data);
  //   }
  // console.log(data);

  function handleInput(e){
    let input = document.querySelector('#calc');
    value = input.value;
  }
  function handleNumber(number){
    value = value + number;
    setValue(value);

    let input = document.querySelector("#calc");
    input.value = value;
    console.log(value);
  }
  document.addEventListener("keydown", (event) => {
    if(/^[0-9]$/.test(event.key)){
      console.log(event.key);
    }

    if(event.key == "+"){
      console.log(event.key);
    }

    
  })



  return(
    <>

         {/* <input type="text" value ={value} onChange={handleChange} placeholder="enter the name"/> */}
         {/* <button onClick={handleClick} >click</button>  */}
        
        {/* <div>
             <p>Microphone : { listening ? "on" : "off"}</p>
            <button onClick={() => SpeechRecognition.startListening({continuous:true})}>start</button>
            <button onClick={SpeechRecognition.stopListening}>stop</button>
            <button onClick={resetTranscript}>reset</button>
            <p>{transcript}</p> 
        </div> */}
       
        { 
            // data.map(value => <p>{value.name}</p>)
         }

         <input type="text"  id="calc" onChange={(e)=>{

            handleNumber(e.target.value);
            console.log(e.target.value);
            
         }}/>
         <button onClick={() => {
            let input = document.querySelector('#calc');
            console.log(input);
            handleNumber("2");
            console.log(input.value);
         }}>2</button>
         <button >+</button>
         <button>3</button>
 
    </>
  );
}

export default App;


//  $servername = "localhost";
//     $username = "root";
//     $password = "shaikRoshan@100";
//     $db = "my_data";

//     $conn = mysqli_connect($servername, $username, $password, $db);

    // if(!$conn){
    //     // die("Connection failed : ". mysqli_connect_error());
    //     echo "disconnected successfully";
    // }
    // else{
    //     echo"connected successfully";
    // }

    // $name = 'john';






    // <?php

    // header("Access-Control-Allow-Origin: http://localhost:517/");
    // header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
    // header("Access-Control-Allow-Headers : Content-Type, Authorization");
    // header("Access-Control-Allow-Crendentials : true");

    // $servername = "localhost";
    // $username = "root";
    // $password = "shaikRoshan@100";
    // $db = "my_data";

    // $conn = mysqli_connect($servername, $username, $password, $db);

    // if(!$conn){
    //     // die("Connection failed : ". mysqli_connect_error());
    //     echo "disconnected successfully";
    // }
    // else{
    //     echo"connected successfully";
    // }

    // $name = 'john';

    // $method = $_SERVER['REQUEST_METHOD'];

    // switch($method){


    //     case "POST":   
    //         $data_value = json_decode(file_get_contents('php://input'));
    //         echo "successdata";

    // }

    // $sql = "INSERT INTO information (name) VALUES ('$name')";


    // if(mysqli_query($conn, $sql)){
    //     echo ("Inserted successfully");
    // }else{
    //     echo ("Not inserted");
    // }



//     mysqli_close($conn);
// ?>