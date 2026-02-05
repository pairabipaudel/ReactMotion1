import React,{useState} from 'react'
import {motion, useMotionValue} from 'framer-motion'
import './App.css'
const App= () => {
    const x=useMotionValue(0);
    const y=useMotionValue(0);

    const collection=[['Life is unpredictable.', 'Every day is a new beginning.','Small steps lead to big changes.','Mistakes are part of growth.'],['Happiness comes from within.','Peace is a choice, not a place.',
        'Time is the most valuable resource.','Gratitude changes perspective.'],['You canot control everything.','Challenges make you stronger.','Kindness always matters.','Comparison steals joy.'],[
        'Rest is productive too.','Change is the only constant.','Love yourself first.','Life is beautiful in its imperfections.']
    ]
    const [number,setNumber]=useState(0)

    const infiniteSlidingContainer ={
        hidden:{},
        show:{
            transition:{staggerChildren:0.5, staggerDirection:1,}
        }
    }

    const infiniteSlidingContainerRight ={
        hidden:{},
        show:{
            transition:{staggerChildren:0.5, staggerDirection:-1,}
        }
    }

    

    const infiniteSlidingButton ={
        hidden:{
         x:'100vw'
        },
        show:{
             x:'0vw',
            transition:{duration:2,ease:'easeOut'}
        }
    } 

    const infiniteSlidingButtonRight={
        hidden:{
            x:'-100vw'
        },
        show:{
            x:'0vw',
            transition:{duration:2,ease:'easeOut',}
        }
    }
    
    const detectMouse=(e)=>{
        x.set(e.clientX -2)
        y.set(e.clientY -2)
    }

  return (

    <div className='fullContainer'>
       <div>
            
               <header>
                 <div className='logo_container'>
                    <button className='logo_button'></button>
                    <p>Welcome</p>
                 </div>
                 <nav>
                    <p>Home</p>
                    <p>Examples</p>
                    <p>Plans</p>
                 </nav>
                 <div className='notification_container'>
                    <button></button>
                    <button></button>
                 </div>
              </header> 

              <div className='heroContainer'
                onMouseMove={detectMouse}
              >
                <div>
                    <p>Hello World!</p>
                    <p>Life is beautiful, even in its unfinished moments.</p>
              </div>

                <motion.div
                style={{
                    
                    left:x,
                    top:y,
                   width:4,
                   height:4,
                   zIndex:2,
                   position:'fixed',
                   background:' rgba(219, 216, 216, 0.5)',
                   borderRadius:'50%',
                }}
                transition={{type:'spring'}}
                className='moving_div'
                />

                <div className='slidingContainer' >

                <motion.div
                className='slidingContainer_inner'
                variants={infiniteSlidingContainer}
                initial='hidden'
                animate='show'
                >
                    {
                    [... Array(10)].map((_,index)=>{
                        
                        return(<motion.button key={index} variants={infiniteSlidingButton}></motion.button>)
                    }
                    )
                    }

        
                </motion.div>

                <motion.div
                className='slidingContainer_innerRight'
                variants={infiniteSlidingContainerRight}
                initial='hidden'
                animate='show'
                
                >
                     {
                    [... Array(10)].map((_,index)=>{
                        
                        return(<motion.button key={index} variants={infiniteSlidingButtonRight}></motion.button>)
                    }
                    )
                    }
                </motion.div>
                </div>
                
              </div>
               

              <div className='spacingContainer'></div>

            
              <motion.div className='container1'
              
              > 
              <div className='container1_text'>
                   <p className='container1_text_topic'>What is peace?</p>
                    <p>Peace is the quiet acceptance of where you are in life, where you stop resisting the present moment and allow yourself to feel grounded and steady, even as things remain uncertain, imperfect, and still in the process of becoming.</p>
                    <p>Peace is feeling okay with where you are, even if everything isn't perfect</p>
              </div>

              <div className='container1_button'>
                  <div>
                    <button></button>
                    <p className='container1_buttonTitle'>Lorem</p>
                    <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit.</p>
                  </div>

                  <div>
                    <button></button>
                    <p className='container1_buttonTitle' >Lorem</p>
                    <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit.</p>
                  </div>
              </div>
                    
              </motion.div>
                  
                  {
                    collection ? 
                    <div className='container2'>
                   <div className='container2_button_container'>
                     <button key={0}>{collection[number][0]}</button>
                      <button key={1}>{collection[number][1]}</button>
                      <button key={2}>{collection[number][2]}</button>
                      <button key={3}>{collection[number][3]}</button>
                      <button key={4}>{collection[number][0]}</button>
                      <button key={5}>{collection[number][1]}</button>
                      <button key={6}>{collection[number][2]}</button>
                      <button key={7}>{collection[number][3]}</button>
                   </div>

                   <div className='choosing_option_container'>
                       <button style={{background: number===0 ? '#608fda' : 'rgb(190, 189, 189)'}} onClick={()=> setNumber(0)}></button>
                       <button style={{background: number===1 ? '#608fda' : 'rgb(190, 189, 189)'}} onClick={()=> setNumber(1)}></button>
                       <button style={{background: number===2 ? '#608fda' : 'rgb(190, 189, 189)'}} onClick={()=> setNumber(2)}></button>
                       <button style={{background: number===3 ? '#608fda' : 'rgb(190, 189, 189)'}} onClick={()=> setNumber(3)}></button>
                   </div>

              </div>
              :
              <h1>Error!</h1>
                  }


              

              
              <div className="container3"
              
              >
                <motion.div className='container3_text'
                   initial={{opacity:0}}
                    whileInView={{opacity:1}}
                    viewport={{once:true,amount:0.3}}
                    transition={{duration:5, ease:'easeOut'}}
                >

                    <p className='container3_text_main'>Lorem ipsum</p>
                    <p className='container3_description'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. </p>
                    
                </motion.div>

                <motion.div className='container3_button'
                        initial={{opacity:0}}
                    whileInView={{opacity:1}}
                    viewport={{once:true,amount:0.3}}
                    transition={{duration:3, ease:'easeOut'}}
                >
                    <div className='container3_button1'>
                        <button></button>
                        <button></button>
                    </div>
                    
                     <div className='container3_button2'>
                        <button></button>
                        <button></button>
                        <button></button>
                        <button></button>
                     </div>
  
                </motion.div>

                <footer>

                </footer>
              </div>
              
              <div >

              </div>
       </div>
    </div>
  )
}

export default App
