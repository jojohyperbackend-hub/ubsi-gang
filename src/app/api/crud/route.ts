// src/app/api/crud/route.ts

import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

// Bottleneck sederhana
const requestQueue: (() => Promise<any>)[] = []
let isProcessing = false

async function processQueue() {
  if (isProcessing || requestQueue.length === 0) return
  
  isProcessing = true
  while (requestQueue.length > 0) {
    const request = requestQueue.shift()
    if (request) {
      await request()
      await new Promise(resolve => setTimeout(resolve, 100))
    }
  }
  isProcessing = false
}

function addToQueue<T>(fn: () => Promise<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    requestQueue.push(async () => {
      try {
        const result = await fn()
        resolve(result)
      } catch (error) {
        reject(error)
      }
    })
    processQueue()
  })
}

// GET - Read data
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    const email = searchParams.get('email')
    const role = searchParams.get('role')

    const result = await addToQueue(async () => {
      let query = supabase.from('ubsigang').select('*')

      if (email) query = query.eq('email', email)
      if (role) query = query.eq('role', role)

      // .single() langsung di-await, bukan di-assign ke query
      if (id) return await query.eq('id', id).single()
      return await query
    })

    const { data, error } = result

    if (error) throw error

    return NextResponse.json({ success: true, data })
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 })
  }
}

// POST - Create data
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const result = await addToQueue(async () => {
      return await supabase.from('ubsigang').insert(body).select()
    })

    const { data, error } = result

    if (error) throw error

    return NextResponse.json({ success: true, data })
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 })
  }
}

// PUT - Update data
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { id, ...updateData } = body

    if (!id) {
      return NextResponse.json({ success: false, error: 'ID required' }, { status: 400 })
    }

    const result = await addToQueue(async () => {
      return await supabase.from('ubsigang').update(updateData).eq('id', id).select()
    })

    const { data, error } = result

    if (error) throw error

    return NextResponse.json({ success: true, data })
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 })
  }
}

// DELETE - Delete data
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json({ success: false, error: 'ID required' }, { status: 400 })
    }

    const result = await addToQueue(async () => {
      return await supabase.from('ubsigang').delete().eq('id', id)
    })

    const { error } = result

    if (error) throw error

    return NextResponse.json({ success: true, message: 'Data deleted' })
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 })
  }
}