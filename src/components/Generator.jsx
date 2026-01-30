import React from 'react'
import SectionWrapper from './SectionWrapper'
import { WORKOUTS } from '../utils/swoldier';

function Header (props){
  const {index, title,description} = props; 

  return (
    <div className="flex flex-col gap-4">
        <div className='flex items-center gap-2 justify-center'>
          <p className='text-3xl sm:text-4xl md:text-5xl font-semibold text-slate-400'>{index}</p>
          <h4 className="text-lg sm:text-2xl md:text-3xl ">{title}</h4>
        </div>
        <p className='text-xl sm:text-base mx-auto'>{description}</p>
    </div>
  )
}


export default function Generator() {
  let showModal = false; 

  return (
    <SectionWrapper header={"generate your workout"} title={["It's", "Huge", "O'clock"]}>
      <Header index={'01'} title={'Pick your poison'} description={'Select the workout you wish to enjoy'}/>
      <div className='grid grid-cols-2 sm:grid-cols-4 gap-4'>
        {Object.keys(WORKOUTS).map((type, typeIndex) => {
          return (
            <button key={typeIndex} className='bg-slate-950 border border-blue-400 py-3 rounded-lg duration-200 hover:border-blue-600'>
              <p className='capitalize'>{type.replaceAll('_', " ")}</p>
            </button>
          )
        })}
      </div>


     <Header index={'02'} title={'Lock on targets'} description={'Select muscle judged for annihiliation'}/>
      <div className='bg-slate-950 p-3 border border-solid border-blue-400 rounded-lg'>
          <div className='relative flex items-center justify-center ' >
            <p>Selec muscles groups</p>
            <i className='fa-solid fa-caret-down absolute right-3 top-1/2 -translate-y-1/2'></i>
          </div>
          {showModal && (
            <div>Modal in the middle</div>
          )}
      </div>
     
    </SectionWrapper>
  )
}
