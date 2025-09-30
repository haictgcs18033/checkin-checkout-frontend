import React, { useState } from 'react'
import "../component/scss/PaginationComponent.scss"
function PaginationComponent(props) {
    const {records ,paginationHandle,currentPage} = props
   
  
  console.log(props);
  const handlePrevPage = () =>{
    paginationHandle(currentPage - 1)
  }
  const handleCurrentPage = (num) =>{
    paginationHandle(num)
  } 
  const handleNextPage = () =>{
     paginationHandle(currentPage + 1)
  }
  return (
    <>
      {/* Pagination controls */}
      <div className='pagination-container py-3'>
        <button
          onClick={() => handlePrevPage()}
          className={records.previous === null ? 'btn-pag btn-out':"btn-pag"}
        >
          <i className="fa-solid fa-angle-left"></i>
        </button>

        {Array.from({ length: records.total_pages }, (_, i) => i + 1 ).map((num) => (
          <button
            key={num}
            onClick={() => handleCurrentPage(num)}
            style={{ fontWeight: num === currentPage ? "bold" : "normal" }}
            className={num === currentPage ? "btn-pag active" : "btn-pag"}
          >
            {num}
          </button>
        ))}

        <button
          onClick={() =>
            handleNextPage()
          }
         
          className={records.next === null ? 'btn-pag btn-out':"btn-pag"}
        >
          <i className="fa-solid fa-angle-right"></i>
        </button>
      </div>
    </>
  )
}

export default PaginationComponent