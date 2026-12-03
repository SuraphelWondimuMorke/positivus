import { useState } from "react";
import data from './data'
import './workprocess.css'

function WorkProcess() {

  const [selected,setSelected] = useState();

  const handleToggle = (currentIndex)=>{
    setSelected(selected == currentIndex ? null : currentIndex)
  }



  return (
    <div className="work-progress-container">
      <div className="header">
        <h2>Our working progress</h2>
        <p>step-by-step guide to achieve <br />
        your business goals </p>
      </div>
      {
        data && data.length == 0 ? <p>error to load data</p> :
        data.map((dataItem,index)=>{
          return <div className="accordian-container" key={index}>
            <div className="question">
              <div className="title-block">
                <h3>{dataItem.title} </h3>
              {
                selected === dataItem.id ?
                  <i className='bx bx-minus-circle' onClick={() => handleToggle(dataItem.id)}></i> :
                  <i className='bx bx-plus-circle' onClick={() => handleToggle(dataItem.id)}></i>
              }
              </div>
              {selected === dataItem.id && <p>{dataItem.description}</p>}
            </div>

          </div>
        })

      }
    </div>
  )
}

export default WorkProcess