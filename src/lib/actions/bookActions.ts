'use server'

import { revalidatePath } from 'next/cache'
import { BookResponseType, BookType, BooksListType, State } from '../definitions'
import { CreateBookFormSchema } from '../schemas'
import { redirect } from 'next/navigation'
import { getServerSession } from 'next-auth/next'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'
import { APIstring } from '../consts'

export const getBooks = async (): Promise<BooksListType | false> => {
  const session = await getServerSession(authOptions)
  const email = session?.user?.email

  try {
    const response = await fetch(`${APIstring}/books/${email}`)

    const books = await response.json()

    return books.map((book: BookResponseType) => ({
      id: book._id,
      title: book.title,
      poster: book.poster,
      createdAt: book.createdAt,
      rate: book.rate,
      description: book.description,
      readAt: book.readAt || []
    }))
  } catch (err) {
    return false
  }
}

export const getBookByID = async ({ id }: { id: string }): Promise<BookType | false> => {
  const session = await getServerSession(authOptions)
  const email = session?.user?.email

  try {
    const response = await fetch(`${APIstring}/books/${id}/${email}`)

    const book = await response.json()

    if (!book._id) return false

    return {
      id: book._id,
      title: book.title,
      poster: book.poster,
      createdAt: book.createdAt,
      rate: book.rate,
      description: book.description,
      readAt: book.readAt || []
    }
  } catch (err) {
    return false
  }
}

export const createBook = async (prevState: State, formData: FormData) => {
  const session = await getServerSession(authOptions)
  const email = session?.user?.email

  const rate = formData.get('book-rate')
  const readDates = formData.getAll('book-read-at')
    .map(d => d.toString().trim())
    .filter(Boolean)

  const validatedFields = CreateBookFormSchema.safeParse({
    title: formData.get('book-title'),
    poster: formData.get('book-poster'),
    rate: parseInt(rate?.toString() || '1'),
    description: formData.get('book-description'),
    readAt: readDates
  })

  if (!validatedFields.success) {
    return {
      errors: {
        external: [],
        ...validatedFields.error.flatten().fieldErrors,
      },
      message: 'Missing Fields. Failed to Create Book.'
    }
  }

  console.log(validatedFields.data)

  try {
    const response = await fetch(`${APIstring}/books/${email}`, {
      headers: {
        'Content-Type': 'application/json'
      },
      method: 'POST',
      body: JSON.stringify({ ...validatedFields.data })
    })
    const newBook = await response.json()

    console.log(newBook)

    if (newBook.errorMessage) {
      return {
        errors: {
          title: [],
          poster: [],
          rate: [],
          description: [],
          external: [newBook.errorMessage]
        },
        message: newBook.errorMessage
      }
    }
  } catch (err) {
    console.log(err)
    return {
      errors: {
        title: [],
        poster: [],
        rate: [],
        description: [],
        external: ['Unexpected Error, try again']
      },
      message: 'Unexpected Error, try again'
    }
  }

  revalidatePath('/books', 'layout')
  return { success: true }
}

export const updateBook = async (id: string, prevState: State, formData: FormData) => {
  const session = await getServerSession(authOptions)
  const email = session?.user?.email

  const rate = formData.get('book-rate')
  const readDates = formData.getAll('book-read-at')
    .map(d => d.toString().trim())
    .filter(Boolean)

  const validatedFields = CreateBookFormSchema.safeParse({
    title: formData.get('book-title'),
    poster: formData.get('book-poster'),
    rate: parseInt(rate?.toString() || '1'),
    description: formData.get('book-description'),
    readAt: readDates
  })

  if (!validatedFields.success) {
    return {
      errors: {
        external: [],
        ...validatedFields.error.flatten().fieldErrors,
      },
      message: 'Missing Fields. Failed to Edit Book.'
    }
  }

  console.log(validatedFields.data)

  try {
    const response = await fetch(`${APIstring}/books/${id}`, {
      headers: {
        'Content-Type': 'application/json'
      },
      method: 'PATCH',
      body: JSON.stringify({ email, book: validatedFields.data })
    })
    const updatedBook = await response.json()

    console.log(updatedBook)

    if (updatedBook.errorMessage) {
      return {
        errors: {
          title: [],
          poster: [],
          rate: [],
          description: [],
          external: [updatedBook.errorMessage]
        },
        message: updatedBook.errorMessage
      }
    }
  } catch (err) {
    console.log(err)
    return {
      errors: {
        title: [],
        poster: [],
        rate: [],
        description: [],
        external: ['Unexpected Error, try again']
      },
      message: 'Unexpected Error, try again'
    }
  }

  revalidatePath(`/books/edit-book/${id}`, 'layout')
  revalidatePath('/books', 'layout')
  return { success: true }
}

export const deleteBook = async (id: string) => {
  const session = await getServerSession(authOptions)
  const email = session?.user?.email

  if (!email) {
    return { success: false, errorMessage: 'Unauthorized' }
  }

  console.log('id', id)
  try {
    const response = await fetch(`${APIstring}/books/${id}`, {
      headers: {
        'Content-Type': 'application/json'
      },
      method: 'DELETE',
      body: JSON.stringify({ email })
    })

    const result = await response.json()

    if (result.errorMessage) {
      return { success: false, errorMessage: result.errorMessage }
    }
  } catch (err) {
    console.log(err)
    return { success: false, errorMessage: 'Unexpected Error, try again' }
  }

  revalidatePath('/books', 'layout')
  return { success: true }
}
