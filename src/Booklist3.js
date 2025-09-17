import React from 'react'

export const Booklist3 = () => {
  return (
    <div className='booklist'> 
    {bookinfo.map((book)=>{
        var {title,imgpath,author,gnere} = book;
        return (<><Book3 title={title} imgpath={imgpath} author={author} gnere={gnere}></Book3></> )
    }
        )}

    </div>

  )
}
const Book3 = (props) => {
    // console.log(props.title, props.imgpath,props.author,props.gnere)
    var{title,imgpath,author,gnere} = props;
    return(
        <div className='book'>
            <h2>{title}</h2>
            <img src = {imgpath} alt= "book cover" width={200} height={300}></img>
            <h5>{author}</h5>
            <h5>{gnere}</h5>
        </div>
    )
}
