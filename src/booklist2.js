import React from 'react'

var bookinfo=[{title:"Ideas and Opinions",
    imgpath:"https://m.media-amazon.com/images/I/610jKE0mMlL._SY522_.jpg", author:" Albert Einstein", gnere:"Biografi"},
    {
        title:"Savitribai Phule",
        imgpath:"https://m.media-amazon.com/images/I/71Dtgi9VIlL._SY425_.jpg" ,author:"  by G. A. Ugale"
    },
    {
        title:"The World as I See It", imgpath:"https://m.media-amazon.com/images/I/81RViQwXYuL._SY522_.jpg",
       
        author:" Albert Einstein", gnere:"Biografi"

    }
]
const booklist2 = () => {
  return (
    <div>
        <Book2 title={bookinfo[0].title} imgpath = {bookinfo[0].imgpath} author={bookinfo[0].author} gnere={bookinfo[0].gnere}>Book1</Book2>
    </div>
  )
}

var Book2 = (props) => {
    console.log(props.title, props.imgpath,props.author,props.gnere)
    var{title,imgpath,author,gnere} = props;
    return(
        <div>
            <h2>[title]</h2>
            <img src = {imgpath} alt= "book cover" width={200} height={300}></img>
            <h5>{author}</h5>
        </div>
    )
    
    
}

export default booklist2
