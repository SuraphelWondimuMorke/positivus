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
              <button
                className="accordion-toggle"
                type="button"
                aria-label={selected === dataItem.id ? "Collapse step" : "Expand step"}
                aria-expanded={selected === dataItem.id}
                onClick={() => handleToggle(dataItem.id)}
              >
                {selected === dataItem.id ? "−" : "+"}
              </button>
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