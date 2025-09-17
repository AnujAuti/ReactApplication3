import React from 'react'
import { bookinfo} from '../bookinfo';
import { useState } from 'react';

export const UseStateArrayOfObjects = () => {
    var[books,setBooks]=useState(bookinfo);
    var deleteAllBooks=()=>{
        setBooks([]);
    }
    var addAllBooks=()=>{
        setBooks(bookinfo);
    }   
     var removeBook=(id)=>{
        var balanceBooks=books.filter((book)=>{
            return book.id!==id;
        })

        setBooks(balanceBooks);
     }
        return (

    <div>
{books.length!=0?<button onClick={deleteAllBooks}>delete All Books</button>:
<button onClick={addAllBooks}>Add All Books</button>}
        <table>
            <thead>
                <tr>
                    <th>Book id </th>
                    <th>Book Title</th>
                    <th>Book images</th>
                    <th>Book author</th> 
                </tr>
            </thead>
            <tbody>
                {books.map((book)=>{
                    var{id,title,imgpath,author}=book;
                    return(
                    <tr>
                        <td>{id}</td>
                        <td>{title}</td>
                        <td><img src={imgpath}  alt="not found"height="100px" width="100px"/></td>
                        <td>{author}</td>
                           <button onClick={()=>{removeBook(id)}}>Remove Book</button>
                    </tr>
                    )
                }
                )}
            </tbody>

        </table>
    </div>
  )
}
