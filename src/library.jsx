import Book from './book'
export default function Library({books}){
  return(
    <div>
      <h1>MY library</h1>
      <h6>book={books.length}</h6>
      <ul>
        {
          books.map(book=><Book key={book.id} book={book}></Book>)
        }
      </ul>
    </div>
  )
}